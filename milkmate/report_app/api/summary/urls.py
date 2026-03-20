from django.urls import path
from .views import TotalMilk, TotalSaleMilk, CustomerTotal,TotalProductSale,ProductTotal,TotalExpense , ExpenseCategoryTotal,TotalIncome


urlpatterns = [

    path("total-milk/",TotalMilk.as_view()),
    path("total-sale-milk/",TotalSaleMilk.as_view()),
    path("cus-sale-milk/",CustomerTotal.as_view()),
    path("product-sale/",TotalProductSale.as_view()),
    path("product-wise/",ProductTotal.as_view()),
    path("total-exp/",TotalExpense.as_view()),
    path("cat-wise-exp/",ExpenseCategoryTotal.as_view()),
     path("total-income/",TotalIncome.as_view()),
    
    
    

]