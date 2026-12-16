from rest_framework import serializers
from .models import User,UserProfile,Department,Role
from django.contrib.auth.password_validation import validate_password
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from rest_framework.exceptions import AuthenticationFailed


# reusable method
def normalize_email(value):
    return value.strip().lower()


class SignupSerializer(serializers.Serializer):
    first_name = serializers.CharField(max_length=30)
    last_name = serializers.CharField(max_length=30,required=False,allow_blank=True)
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True,validators=[validate_password])

    def validate_email(self, value):
        value = value.strip().lower()
        if User.objects.filter(email__iexact=value).exists():
            raise serializers.ValidationError("An account with this email already exists.")
        return value
    def create(self, validated_data):
        password = validated_data.pop("password")
        user_input_data = User.objects.create_user(
        password=password,
        is_active=False,
        email_verified=False,
        **validated_data)
        return user_input_data
    
class LoginSerializer(TokenObtainPairSerializer):
    def validate(self, attrs):
        email = attrs.get("email")
        if email:
            attrs["email"] = normalize_email(email)
        data = super().validate(attrs)
        if not self.user.email_verified:
            raise AuthenticationFailed("please verify you email before login")
        return data
            
class Profileserializers(serializers.ModelSerializer):
    first_name = serializers.CharField(source="user.first_name",required=False,allow_blank=True)
    last_name = serializers.CharField(source="user.first_name",required=False,allow_blank=True)
    email = serializers.EmailField(source="user.email",read_only=True)
    department_name = serializers.CharField(source="department.name",read_only=True)
    role_names = serializers.SlugRelatedField(many=True,read_only=True,slug_field="name",source="roles")
    department = serializers.PrimaryKeyRelatedField(queryset=Department.objects.filter(is_active=True),required=False,allow_null=True)
    roles = serializers.PrimaryKeyRelatedField(queryset=Role.objects.filter(is_active=True),many=True,required=False)
    class Meta:
        model = UserProfile
        fields=[
            "first_name",
            "email",
            "profile_photo",
            "job_title",
            "department",
            "department_name",
            "roles",
            "role_names",
            "work_location",
            "bio",
        ]
    def update(self,instance,validated_data):
        user_data = validated_data.pop("user",{})
        user = instance.user
        for field, value in user_data.items():
            setattr(user, field, value)
        if user_data:
            user.save()
        return super().update(instance, validated_data)
