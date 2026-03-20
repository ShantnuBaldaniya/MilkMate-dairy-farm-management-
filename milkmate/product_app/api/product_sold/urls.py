
from django.urls import path
from .views import (AddProductSale, GetProductSale, UpdateProductSale, DeleteProductSale,GetProductSaleById)

urlpatterns = [

    path("add-product-sale/", AddProductSale.as_view()),
    path("get-product-sale/", GetProductSale.as_view()),
    path("get-product-sale/<int:id>/", GetProductSaleById.as_view()),
    path("update-product-sale/<int:id>/", UpdateProductSale.as_view()),
    path("del-product-sale/<int:id>/", DeleteProductSale.as_view()),

]