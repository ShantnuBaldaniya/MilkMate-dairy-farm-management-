from django.urls import path
from .views import AddWasteMilk,GetWasteMilk,GetWasteMilkById,DeleteWasteMilk

urlpatterns = [
    

path("add-waste/", AddWasteMilk.as_view()),
path("get-waste/", GetWasteMilk.as_view()),
path("get-waste/<int:id>/", GetWasteMilkById.as_view()),
path("del-waste/<int:id>/", DeleteWasteMilk.as_view()),

]