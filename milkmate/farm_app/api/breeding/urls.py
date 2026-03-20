from django.urls import path
from .views import AddBreed,GetBreeding,GetBreedings,UpdateBreeding,DeleteBreeding

urlpatterns = [
    path("add-breeding/",AddBreed.as_view()),
    path("get-breeding/", GetBreedings.as_view()),
    path("get-breeding/<int:id>/", GetBreeding.as_view()),
    path('update-breeding/<int:id>/',UpdateBreeding.as_view()),
    path("del-breeding/<int:id>/", DeleteBreeding.as_view()),  
]