from django.urls import path
from .views import AddExpenseCategory, GetExpenseCategory, AddExpense, GetExpenses, GetExpense, UpdateExpense, DeleteExpense

urlpatterns = [

    path("add-expense-category/", AddExpenseCategory.as_view()),
    path("get-expense-category/", GetExpenseCategory.as_view()),
    path("add-expenses/", AddExpense.as_view()),
    path("get-expenses/", GetExpenses.as_view()),
    path("get-expense/<int:id>/", GetExpense.as_view()),
    path("update-expense/<int:id>/", UpdateExpense.as_view()),
    path("del-expense/<int:id>/", DeleteExpense.as_view()),

]