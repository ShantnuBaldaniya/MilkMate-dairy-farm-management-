from django.urls import path
from .views import AddAnimal,GetAnimals,GetAnimal,UpdateAnimal,DeleteAnimal

urlpatterns = [
    path("add-animal/", AddAnimal.as_view()),
    path('get-animal/',GetAnimals.as_view()),
    path("get-animal/<int:id>/", GetAnimal.as_view()),
    path('update-animal/<int:id>/',UpdateAnimal.as_view()),
    path('del-animal/<int:id>/',DeleteAnimal.as_view()),
     
]
