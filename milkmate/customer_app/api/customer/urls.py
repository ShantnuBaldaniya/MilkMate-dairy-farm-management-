from django.urls import path
from .views import *

urlpatterns = [

    path("add-customers/", AddCustomer.as_view()),
    path("get-customers/", GetCustomers.as_view()),
    path("get-customers/<int:id>/", GetCustomer.as_view()),
    path("update-customers/<int:id>/", UpdateCustomer.as_view()),
    path("del-customers/<int:id>/", DeleteCustomer.as_view()),

]