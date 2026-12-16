from django.shortcuts import render
from rest_framework import status
from rest_framework.response import Response
from .models import User,EmailVerification,PasswordResetOTP
from rest_framework.views import APIView
from .serializers import SignupSerializer,LoginSerializer,Profileserializers
from django.shortcuts import get_object_or_404
from .utils import generate_otp, hash_otp, verify_otp
# from .services.email_service import (build_verification_link,send_verification_email,)
from datetime import timedelta
from django.conf import settings
from django.utils import timezone
from .services.otp_service import send_otp_email ,forgot_password_email
from rest_framework.permissions import AllowAny,IsAuthenticated
from rest_framework_simplejwt.views import TokenObtainPairView
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework.parsers import MultiPartParser, FormParser, JSONParser

class UserSignUp(APIView):
    permission_classes=[AllowAny]
    def post(self, request):
        print("incoming data ",request.data)
        Signup_user_data = SignupSerializer(data = request.data)
        if Signup_user_data.is_valid():
            print("validated data ", Signup_user_data.validated_data)
            user = Signup_user_data.save()
            otp = generate_otp()
            print("views opt generate", otp)
            otp_hash = hash_otp(otp)
            print ("this is the otp_hash", hash_otp)
            print("generated OTP", otp)
            EmailVerification.objects.update_or_create(user = user,defaults={
                "otp_hash":otp_hash,
                "expires_at":timezone.now()+ timedelta(seconds=settings.EMAIL_OTP_EXPIRY_SECONDS),
                "last_sent_at": timezone.now(),
                "attempts":0,
                })
            print("this is the verification db",user )
            send_otp_email(user.email,otp)
            return Response({
                "message":"OTP generated. please verfiy you email.."},
            status=status.HTTP_201_CREATED)
        return Response(Signup_user_data.errors,status=status.HTTP_400_BAD_REQUEST)

class verify_email(APIView):
    permission_classes=[AllowAny]
    def post(self, request):
        email = request.data.get("email")
        otp= request.data.get("otp")
        print("this is api recived in the api verfication",request)
        if not email or not otp:
            return Response({
                "message":"Email and otp are required"
            },status=status.HTTP_400_BAD_REQUEST)
        try:
            user=User.objects.get(email__iexact=email)
            print("this is first inside the try functions",user)
            verification = EmailVerification.objects.get(user=user)
            print ("this one is the inside the verfications",verification)
        except (User.DoesNotExist, EmailVerification.DoesNotExist):
            return Response({
                "message":"Invalid verfication request."
            },status=status.HTTP_400_BAD_REQUEST)
        if user.email_verified:
            return Response({
                "message":"Email already verfied"
            })
        if verification.expires_at <= timezone.now():
            return Response({
                "message":"OPT expired. please request a new OTP"
            },status=status.HTTP_400_BAD_REQUEST)
        max_attempts = settings.EMAIL_OTP_MAX_ATTEMPTS
        if verification.attempts >= max_attempts:
            return Response(
                {"message": "Maximum OTP attempts exceeded"},
                status=status.HTTP_400_BAD_REQUEST
            )
        verification.attempts +=1
        verification.save(update_fields=["attempts"])
        if not verify_otp(otp,verification.otp_hash):
            return Response({"message":"invalid otp"},status=status.HTTP_400_BAD_REQUEST)
        user.email_verified = True
        user.is_active = True
        user.save(update_fields=["email_verified", "is_active"])
        verification.delete()
        refresh = RefreshToken.for_user(user)
        return Response(
            {
                "message": "Email verified successfully",
                "access": str(refresh.access_token),
                "refresh": str(refresh)
            },
            status=status.HTTP_200_OK
        )
        
        
class ResendOTP(APIView):
    permission_classes=[AllowAny]
    def post(self,request):
        email = request.data.get("email")
        if not email:
            return Response({"message":"Email is required"},status=status.HTTP_400_BAD_REQUEST)
        try:
            user = User.objects.get(email__iexact = email)
        except User.DoesNotExist:
            return Response({
                "message":"Invalid verification request."
            },status=status.HTTP_400_BAD_REQUEST)
        try:
            verification = EmailVerification.objects.get(user=user)
        except EmailVerification.DoesNotExist:
            return Response({
            "message": "Verification record not found."}, status=status.HTTP_400_BAD_REQUEST)
        now = timezone.now()
        cooldown = settings.EMAIL_OTP_RESEND_COOLDOWN_SECONDS
        elapsed = (now - verification.last_sent_at).total_seconds()
        if elapsed < cooldown:
            remaining = int(cooldown - elapsed) + 1
            return Response({"message": "Please wait before requesting another OTP.","retry_after": remaining
            }, status=status.HTTP_429_TOO_MANY_REQUESTS)
        otp = generate_otp()
        otp_hash = hash_otp(otp)

        # Replace the previous OTP
        verification.otp_hash = otp_hash
        verification.expires_at = now + timedelta(
            seconds=settings.EMAIL_OTP_EXPIRY_SECONDS
        )
        verification.last_sent_at = now
        verification.attempts = 0
        verification.save(update_fields=[
            "otp_hash",
            "expires_at",
            "last_sent_at",
            "attempts"
        ])

        # Send the new OTP to the user's email
        send_otp_email(user.email, otp)

        return Response({
            "message": "New OTP sent successfully."
        }, status=status.HTTP_200_OK)    
                
                
class UserLogin(TokenObtainPairView):
    serializer_class = LoginSerializer
    
        
class ForgotPassword(APIView):
    permission_classes=[AllowAny]
    def post(self,request):
        email = request.data.get("email","").strip().lower()
        if not email:
            return Response(
                {"error":"Email is required"},
                status=status.HTTP_400_BAD_REQUEST
            )
        user = User.objects.filter(email__iexact=email).first()
        generic_response = {
            "message": (
                "If an eligible account exists, "
                "a password reset OTP will be sent."
            )
        }
        now = timezone.now()
        existing_otp = PasswordResetOTP.objects.filter(
            user=user,
            is_used=False,
            expires_at__gt=now
        ).order_by("-created_at").first()

        cooldown = settings.PASSWORD_RESET_OTP_RESEND_COOLDOWN_SECONDS

        if existing_otp:
            elapsed = (now - existing_otp.created_at).total_seconds()

            if elapsed < cooldown:
                return Response(
                    {
                        **generic_response,
                        "retry_after": max(1, int(cooldown - elapsed))
                    },
                    status=status.HTTP_200_OK
                )
        otp = generate_otp()
        PasswordResetOTP.objects.filter(
            user=user,
            is_used=False
        ).update(is_used=True)
        reset_otp = PasswordResetOTP.objects.create(
            user=user,
            otp_hash=hash_otp(otp),
            expires_at=now + timedelta(
                seconds=settings.PASSWORD_RESET_OTP_EXPIRY_SECONDS
            )
        )
        try:
            forgot_password_email(email, otp)
        except Exception:
            reset_otp.delete()
            return Response(
                {"error": "Unable to send reset email. Please try again."},
                status=status.HTTP_503_SERVICE_UNAVAILABLE
            )
        return Response(
            generic_response,
            status=status.HTTP_200_OK
            )
        
class RestPassword(APIView):
    permission_classes = [AllowAny]

    def post(self, request):

        email = request.data.get("email", "").strip().lower()
        otp = request.data.get("otp", "").strip()
        new_password = request.data.get("new_password", "")
        confirm_password = request.data.get("confirm_password", "")

        if not all([email, otp, new_password, confirm_password]):
            return Response(
                {"message": "All fields are required"},
                status=status.HTTP_400_BAD_REQUEST
            )

        if new_password != confirm_password:
            return Response(
                {"message": "Passwords do not match"},
                status=status.HTTP_400_BAD_REQUEST
            )

        user = User.objects.filter(
            email__iexact=email,
            is_active=True,
            email_verified=True
        ).first()

        if not user:
            return Response(
                {"message": "Invalid reset request"},
                status=status.HTTP_400_BAD_REQUEST
            )

        reset_otp = PasswordResetOTP.objects.filter(
            user=user,
            is_used=False
        ).order_by("-created_at").first()

        if not reset_otp or reset_otp.expires_at <= timezone.now():
            return Response(
                {"message": "Invalid or expired OTP"},
                status=status.HTTP_400_BAD_REQUEST
            )

        max_attempts = settings.PASSWORD_RESET_OTP_MAX_ATTEMPTS

        if reset_otp.attempts >= max_attempts:
            reset_otp.is_used = True
            reset_otp.save(update_fields=["is_used"])

            return Response(
                {"message": "Maximum OTP attempts exceeded"},
                status=status.HTTP_400_BAD_REQUEST
            )

        if not verify_otp(otp, reset_otp.otp_hash):
            reset_otp.attempts += 1

            if reset_otp.attempts >= max_attempts:
                reset_otp.is_used = True

            reset_otp.save(update_fields=["attempts", "is_used"])

            return Response(
                {"message": "Invalid OTP"},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            validate_password(new_password, user=user)

        except ValidationError as error:
            return Response(
                {"message": error.messages},
                status=status.HTTP_400_BAD_REQUEST
            )

        user.set_password(new_password)
        user.save(update_fields=["password"])

        PasswordResetOTP.objects.filter(
            user=user,
            is_used=False
        ).update(is_used=True)

        return Response(
            {"message": "Password reset successfully"},
            status=status.HTTP_200_OK
        )
class changepassword(APIView):
    permission_classes=[AllowAny]
    def post(self,request):
        email = request.data.get('email',"").strip().lower()
        otp = request.data.get("otp","").strip()
        new_password = request.data.get("new_Password","")
        confirm_password=request.data.get("conform_Password","")
        
        if not all ([email,otp,new_password,confirm_password]):
            return Response(
                {"message":"All fields are require"},
                status=status.HTTP_400_BAD_REQUEST
            )
        if new_password != confirm_password:
            return Response(
                {"message":"password do not match"},
                status=status.HTTP_400_BAD_REQUEST
            )
        user=User.objects.filter(
            email__iexact=email,
            is_active=True,
            email_verified=True
        ).first()
        if not user:
            return Response(
                {"message":"Invalid reset request"},
                status=status.HTTP_400_BAD_REQUEST
            )
        reset_otp = PasswordResetOTP.objects.filter(
            user=user,
            is_used=False
        )
        if not reset_otp or reset_otp.expires_at <= timezone.now():
            return Response({
                "message":"Invalide or expired otp"
            },status=status.HTTP_400_BAD_REQUEST)
        max_attempts = settings.PASSWORD_RESET_OTP_MAX_ATTEMPTS
        if reset_otp.attempts >= max_attempts:
            reset_otp.is_used =True
            reset_otp.save(update_fields=["is_used"])
            return Response(
                {"message":"Maximum OTP attempts exceeded"},
                status=status.HTTP_400_BAD_REQUEST
            )
        if not verify_otp(otp, reset_otp.otp_hash):
            reset_otp.attempts +=1
            if reset_otp.attempts >=max_attempts:
                reset_otp.is_used =True
            reset_otp.save(update_fields=["attempts","is_used"])
            return Response(
                {"message":"Invalide OTP"},
                status=status.HTTP_400_BAD_REQUEST
            )
        try:
            validate_password(new_password, user=User)
        except ValidationError as error:
            return Response(
                {"message": error.messages},
                status=status.HTTP_400_BAD_REQUEST
            )

        user.set_password(new_password)
        user.save(update_fields=["password"])

        PasswordResetOTP.objects.filter(
            user=user,
            is_used=False
        ).update(is_used=True)

        return Response(
            {"message": "Password reset successfully"},
            status=status.HTTP_200_OK
        )
        

class Userprofile(APIView):
    permission_classes=[AllowAny]
    permission_classes=[IsAuthenticated]
    parser_classes=[MultiPartParser,FormParser,JSONParser]
    def get_profile(self, user):
        profile, created = Userprofile.objects.get_or_create(user=user)
        return profile
    def get(self, request):

        profile = self.get_profile(request.user)

        serializer = Profileserializers(
            profile,
            context={"request": request}
        )

        return Response(serializer.data)

    def patch(self, request):

        profile = self.get_profile(request.user)

        serializer = Profileserializers(
            profile,
            data=request.data,
            partial=True,
            context={"request": request}
        )
        if serializer.is_valid():
            serializer.save()
            return Response({
                "message":"profile update successfully",
                "data":serializer.data
            },status=status.HTTP_100_CONTINUE)
        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )    