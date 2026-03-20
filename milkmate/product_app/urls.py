from django.urls import path, include

urlpatterns = [

     path("",include("product_app.api.product.urls")),
     path("",include("product_app.api.product_sold.urls")),
     path("",include("product_app.api.milk_use.urls")),
     path("",include("product_app.api.waste_milk.urls")),
     
]