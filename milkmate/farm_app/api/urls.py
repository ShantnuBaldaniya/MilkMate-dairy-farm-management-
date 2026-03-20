from django.urls import path, include

urlpatterns = [

    path("animal/", include("farm_app.api.animal.urls")),
    path("milk/", include("farm_app.api.dairy_milk.urls")),
    path("vaccination/", include("farm_app.api.vaccination.urls")),
    path("breeding/", include("farm_app.api.breeding.urls")),
    path("calf/", include("farm_app.api.calf.urls")),
    path("expenses/", include("farm_app.api.expenses.urls")),

]