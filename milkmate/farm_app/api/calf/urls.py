from django.urls import path
from .views import AddCalf,GetCalf,GetCalfs

urlpatterns = [
    
    path('add-calf/',AddCalf.as_view()),
    path('get-calf/',GetCalfs.as_view()),
    path('get-calf/<int:id>/',GetCalf.as_view()),
    # path('update-calf/<int:id>/',UpdateCalf.as_view()),
    # path('del-calf/<int:id>/',DeletCalf.as_view()),
]