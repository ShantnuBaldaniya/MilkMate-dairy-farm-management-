from django.urls import path
from .views import FinalReport

urlpatterns = [

    path("report/", FinalReport.as_view()),

]