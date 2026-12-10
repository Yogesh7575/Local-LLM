import secrets
from django.conf import settings
from django.core.mail import send_mail
from django.contrib.auth.hashers import make_password, check_password


def generate_otp():
    print("this is the generated new otp",generate_otp)
    return str(secrets.randbelow(900000) + 100000)


def hash_otp(otp):
    print("hashing otp...............", otp)
    return make_password(otp)


def verify_otp(otp, otp_hash):
    print("verifying otp...............", otp, otp_hash)
    return check_password(otp, otp_hash)

