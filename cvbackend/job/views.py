from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from .models import Job
from .serializers import JobSerializer


# -----------------------------
# ADD JOB
# -----------------------------
@api_view(['POST'])
def add_job(request):
    serializer = JobSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response({"message": "Job Added Successfully"}, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# -----------------------------
# GET ALL JOBS
# -----------------------------
@api_view(['GET'])
def get_jobs(request):
    jobs = Job.objects.all().order_by('-created_at')
    serializer = JobSerializer(jobs, many=True)
    return Response(serializer.data)


# -----------------------------
# GET SINGLE JOB (FOR EDIT)
# -----------------------------
@api_view(['GET'])
def get_single_job(request, pk):
    try:
        job = Job.objects.get(id=pk)
    except Job.DoesNotExist:
        return Response({"error": "Job not found"}, status=status.HTTP_404_NOT_FOUND)

    serializer = JobSerializer(job)
    return Response(serializer.data)


# -----------------------------
# UPDATE JOB
# -----------------------------
@api_view(['PUT'])
def update_job(request, pk):
    try:
        job = Job.objects.get(id=pk)
    except Job.DoesNotExist:
        return Response({"error": "Job not found"}, status=status.HTTP_404_NOT_FOUND)

    serializer = JobSerializer(job, data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response({"message": "Job updated successfully"})
    
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# -----------------------------
# DELETE JOB
# -----------------------------
@api_view(['DELETE'])
def delete_job(request, pk):
    try:
        job = Job.objects.get(id=pk)
    except Job.DoesNotExist:
        return Response({"error": "Job not found"}, status=status.HTTP_404_NOT_FOUND)

    job.delete()
    return Response({"message": "Job deleted successfully"}, status=status.HTTP_200_OK)
