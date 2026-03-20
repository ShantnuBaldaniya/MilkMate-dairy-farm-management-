from django.urls import path

from .views import AddMilk, GetMilk, GetMilkRecord, UpdateMilk,DeleteMilk


urlpatterns = [

    path("add-milk/",AddMilk.as_view()),
    path("get-milk/",GetMilk.as_view()),
    path("get-milk/<int:id>/",GetMilkRecord.as_view()),
    path("update-milk/<int:id>/",UpdateMilk.as_view()),
    path("del-milk/<int:id>/",DeleteMilk.as_view()),

]
