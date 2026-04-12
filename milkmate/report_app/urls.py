from django.urls import path, include

urlpatterns = [

    path("",include("report_app.api.summary.urls")),
    path("", include("report_app.api.profit.urls")),
     path("", include("report_app.api.final.urls")),

]