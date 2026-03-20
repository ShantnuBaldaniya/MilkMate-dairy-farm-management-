from django.urls import path, include

urlpatterns = [
    path("", include("farm_app.api.animal.urls")),
    path("", include("farm_app.api.breeding.urls")),
    path("", include("farm_app.api.calf.urls")),
    path("", include("farm_app.api.vaccination.urls")),
    path("", include("farm_app.api.expenses.urls")),
    path("", include("farm_app.api.dairy_milk.urls")),
]