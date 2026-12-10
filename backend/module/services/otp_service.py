from django.conf import settings
from django.core.mail import send_mail


def send_otp_email(email, otp):
    subject = "MAS Email Verification"

    message = (
        f"Your MAS verification code is: {otp}\n\n"
        f"This code expires in "
        f"{settings.EMAIL_OTP_EXPIRY_SECONDS} seconds.\n"
        "Do not share this code with anyone."
    )

    return send_mail(
        subject,
        message,
        settings.DEFAULT_FROM_EMAIL,
        [email],
    )
    
def forgot_password_email(email,otp,purpose="verfication"):
    if purpose == "password_reset":
        subject = "MAS password Reset"
        message = (
            f"Your password reset code is :{otp}\n\n"
            "Do not share this code with anyone."
        )
    else:
        subject = "Email verfication"
        message =(
            f"Your MAS verification code is: {otp}\n\n"
            f"This code expires in "
            f"{settings.EMAIL_OTP_EXPIRY_SECONDS} seconds.\n"
            "Do not share this code with anyone."
        )
    return send_mail(
        subject,
        message,
        settings.DEFAULT_FROM_EMAIL,
        [email],
    )