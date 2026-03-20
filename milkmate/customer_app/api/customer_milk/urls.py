from django.urls import path
from .views import *

urlpatterns = [

    path("add-milk-customers/", AddCustomerMilk.as_view()),
    path("get-milk-customers/", GetCustomerMilk.as_view()),
    path("get-milk-customers/<int:id>/", GetCustomerMilkById.as_view()),
    path("update-milk-customers/<int:id>/", UpdateCustomerMilk.as_view()),
    path("del-milk-customers/<int:id>/", DeleteCustomerMilk.as_view()),
    
]