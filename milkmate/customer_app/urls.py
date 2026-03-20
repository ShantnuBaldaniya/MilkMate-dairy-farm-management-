from django.urls import path, include

urlpatterns = [

    path("", include("customer_app.api.customer.urls")),
    path("", include("customer_app.api.customer_milk.urls")),
]
