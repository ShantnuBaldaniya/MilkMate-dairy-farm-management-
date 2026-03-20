from django.urls import path
from .views import *

urlpatterns = [

    path("add-vaccinations/", AddVaccination.as_view()),
    path("get-vaccinations/", GetVaccinations.as_view()),
    path("get-vaccinations/<int:id>/", GetVaccination.as_view()),
    path("update-vaccinations/<int:id>/", UpdateVaccination.as_view()),
    path("del-vaccinations/<int:id>/", DeleteVaccination.as_view()),

]