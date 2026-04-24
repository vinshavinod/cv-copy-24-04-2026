from django.urls import path
from . import views

urlpatterns = [
    # CREATE + LIST
    path("add-job/", views.add_job),
    path("jobs/", views.get_jobs),

    # GET SINGLE + UPDATE + DELETE
    path("jobs/<int:pk>/", views.get_single_job),
    path("update-job/<int:pk>/", views.update_job),
    path("delete-job/<int:pk>/", views.delete_job),
]
