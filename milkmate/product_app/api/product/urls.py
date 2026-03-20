from django.urls import path
from .views import (AddProduct, GetProducts, UpdateProduct, DeleteProduct,)

urlpatterns = [

    path("add-products/", AddProduct.as_view()),
    path( "get-products/", GetProducts.as_view() ),
    path( "update-products/<int:id>/", UpdateProduct.as_view() ),
    path("del-products/<int:id>/", DeleteProduct.as_view() ),

]