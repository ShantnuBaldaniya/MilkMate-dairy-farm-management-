from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.db.models import Sum
from customer_app.models import CustomerMilkRecord
from product_app.models import ProductSold
from farm_app.models import Expense,Milk



class Profit(APIView):
    permission_classes=[IsAuthenticated]

    def get(self, request):
        try:

            Dairy_milk = Milk.objects.aggregate(Sum("amount") )["amount__sum"] or 0

            milk_sale = CustomerMilkRecord.objects.aggregate(Sum("total_amount"))["total_amount__sum"] or 0

            product_sale = ProductSold.objects.aggregate( Sum("total"))["total__sum"] or 0

            expense = Expense.objects.aggregate(Sum("amount"))["amount__sum"] or 0
            
            total_income = Dairy_milk + milk_sale + product_sale
            profit = total_income - expense

            return Response({

                "status": "success",
                "total_income": total_income,
                "total_expense": expense,
                "profit": profit

            })

        except Exception as e:
            return Response({
                "status": "error",
                "message": str(e)
            })