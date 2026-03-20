from django.urls import path, include

urlpatterns = [

    path("", include("user_app.api.account.urls")),
    path("", include("user_app.api.auth.urls")),

]