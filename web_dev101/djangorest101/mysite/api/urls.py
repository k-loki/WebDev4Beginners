from django.urls import include, path
from . views import BlogPostListCreate, blogpost_detail


urlpatterns = [
    path('blogs/', BlogPostListCreate.as_view(), name="blogpost-create-view"), # include the urls from the api app
    path("blogs/<int:id>", blogpost_detail, name="blogpost-detail"),
]
