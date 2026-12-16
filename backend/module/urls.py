from django.urls import path
from .views import UserSignUp,UserLogin,verify_email,ResendOTP,ForgotPassword,RestPassword,changepassword,Userprofile
from rest_framework_simplejwt.views import TokenRefreshView

urlpatterns = [
    path( "signup/", UserSignUp.as_view(), name = "signup"),
    path("verify-email/",verify_email.as_view(),name="verify_email"),
    path("login/", UserLogin.as_view(), name = "login"),
    path("resend-otp/", ResendOTP.as_view()),
    path("token/refresh/", TokenRefreshView.as_view()),
    path("forgotpassword/",ForgotPassword.as_view()),
    path("changepassword/",RestPassword.as_view()),
    path("profile/me/", Userprofile.as_view(), name="user-profile"),
]