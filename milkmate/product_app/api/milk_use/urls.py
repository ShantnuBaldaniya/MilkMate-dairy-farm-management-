from django.urls import path
from .views import AddMilkUse,GetMilkUse,GetMilkUseById,UpdateMilkUse, DeleteMilkUse

urlpatterns = [

    path("add-milk-use/", AddMilkUse.as_view()),
    path("get-milk-use/", GetMilkUse.as_view()),
    path("get-milk-use/<int:id>/", GetMilkUseById.as_view()),
    path("update-milk-use/<int:id>/", UpdateMilkUse.as_view()),
    path("del-milk-use/<int:id>/", DeleteMilkUse.as_view()),

]