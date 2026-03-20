from django.urls import path
from .views import Profit

urlpatterns = [

    path("profit/",Profit.as_view() ),

]