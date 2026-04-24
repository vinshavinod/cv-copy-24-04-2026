from django.shortcuts import render
from django.http import HttpResponse, JsonResponse
import qrcode
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .models import Student
from .serializers import StudentSerializer
from rest_framework.permissions import IsAuthenticated

# JWT imports
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth.models import User
from django.contrib.auth import authenticate
from rest_framework.permissions import AllowAny


from django.utils.http import urlsafe_base64_decode
from django.utils.encoding import force_str
from django.contrib.auth.tokens import default_token_generator

import random
import string
from django.core.mail import send_mail
from django.conf import settings

# ---------------------------
# Student APIs
# ---------------------------
from django.contrib.auth.tokens import default_token_generator
from django.utils.http import urlsafe_base64_encode
from django.utils.encoding import force_bytes

class StudentCreate(APIView):
    permission_classes = [AllowAny]
    authentication_classes = []

    def post(self, request):
        serializer = StudentSerializer(data=request.data)
        if serializer.is_valid():
            student = serializer.save()
            email = student.email

            # Create user
            user = User.objects.create_user(
                username=email,
                email=email,
            )
            user.set_unusable_password()
            user.save()

            # 🔥 VERY IMPORTANT LINE
            student.user = user
            student.save()

            # 🔐 Generate reset token
            uid = urlsafe_base64_encode(force_bytes(user.pk))
            token = default_token_generator.make_token(user)

            reset_url = f"http://192.168.1.14:5173/reset-password/{uid}/{token}"

            send_mail(
                subject="Set Your Password",
                message=f"""
Hello {student.name},

Your account has been created.

Click below link to set your password:
{reset_url}

Thank you.
""",
                from_email=settings.EMAIL_HOST_USER,
                recipient_list=[email],
            )

            return Response(
                {"message": "Student created. Password reset link sent."},
                status=201
            )

        return Response(serializer.errors, status=400)


class StudentList(APIView):
    permission_classes = [IsAuthenticated]  # Protected
    def get(self, request):
        students = Student.objects.all().order_by('-id')
        serializer = StudentSerializer(students, many=True)
        return Response(serializer.data)

# ---------------------------
# QR Code Generator
# ---------------------------
def generate_qr(request):
    url = "http://10.119.108.182:5173/" 
    qr_img = qrcode.make(url)
    
    response = HttpResponse(content_type="image/png")
    qr_img.save(response, "PNG")
    return response

# ---------------------------
# HR Login using JWT
# ---------------------------
from rest_framework.decorators import api_view

@api_view(["POST"])
def hr_login(request):
    username_or_email = request.data.get("username")
    password = request.data.get("password")

    # 1️⃣ Try login directly as username
    user = authenticate(username=username_or_email, password=password)

    # 2️⃣ If that fails, try searching by email
    if user is None:
        try:
            user_obj = User.objects.get(email=username_or_email)
            user = authenticate(username=user_obj.username, password=password)
        except User.DoesNotExist:
            return Response({"detail": "Invalid username or email"}, status=401)

    # 3️⃣ If still None => invalid password
    if user is None:
        return Response({"detail": "Invalid password"}, status=401)

    # 4️⃣ Success → Generate token
    refresh = RefreshToken.for_user(user)
    return Response({
        "access": str(refresh.access_token),
        "refresh": str(refresh)
    })


@api_view(["POST"])
def reset_password(request):
    uid = request.data.get("uid")
    token = request.data.get("token")
    password = request.data.get("new_password")

    if not uid or not token or not password:
        return Response({"error": "Missing data"}, status=400)

    try:
        uid = force_str(urlsafe_base64_decode(uid))
        user = User.objects.get(pk=uid)
    except User.DoesNotExist:
        return Response({"error": "Invalid user"}, status=400)

    if default_token_generator.check_token(user, token):
        user.set_password(password)
        user.save()
        return Response({"message": "Password reset success"})
    return Response({"error": "Invalid token"}, status=400)


# ----------------------
# StudentMe
# ----------------------
class StudentMe(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        student = Student.objects.get(user=request.user)
        serializer = StudentSerializer(student)
        return Response(serializer.data)
