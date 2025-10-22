from django.shortcuts import render
from django.http import JsonResponse

from .models import BlogPost
from .serializers import BlogPostSerializer

from rest_framework import generics
from rest_framework import status
from rest_framework.response import Response
from rest_framework.decorators import api_view


# Create your views here.

class BlogPostListCreate(generics.ListCreateAPIView):
    queryset = BlogPost.objects.all()
    serializer_class = BlogPostSerializer



# @api_view(["GET", "PUT"])
def blogpost_detail(request, id):
    try:
        query = BlogPost.objects.get(pk=id)
    except BlogPost.DoesNotExist:
        return Response(status=status.HTTP_404_NOT_FOUND)
    
    print("Query: ", query)

    if request.method == "GET":
        serializer = BlogPostSerializer(query, many=False)
        return JsonResponse(serializer.data)
    
    elif request.method == "PUT":
        serializer = BlogPostSerializer(query, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return JsonResponse(serializer.data)
        return JsonResponse(serializer.errors, status=status.HTTP_400_BAD_REQUEST)