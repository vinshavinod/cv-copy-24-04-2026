from django.urls import path
from .views import StudentCreate, StudentList, hr_login, StudentMe, reset_password

urlpatterns = [
    path("create/", StudentCreate.as_view()),
    path("", StudentList.as_view()),
    path("login/", hr_login, name="hr_login"),
    path("reset-password/", reset_password, name="reset_password"),
    path("me/", StudentMe.as_view(), name="studentMe"),
]
