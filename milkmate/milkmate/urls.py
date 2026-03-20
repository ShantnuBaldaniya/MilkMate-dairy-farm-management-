
from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    path("api/", include("farm_app.urls")),
    path("api/",include("user_app.urls")),
    path("api/",include("customer_app.urls")),
    path("api/",include("product_app.urls")),
    path("api/",include("report_app.urls")),
   
]
