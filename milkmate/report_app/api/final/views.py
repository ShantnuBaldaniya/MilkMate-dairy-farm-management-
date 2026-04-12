from rest_framework.views import APIView
from rest_framework.response import Response
from django.db.models import Sum

from farm_app.models import Milk,Expense
from customer_app.models import CustomerMilkRecord
from product_app.models import ProductSold



class FinalReport(APIView):
    
    
    def get(self, request):
        try:

            month = request.GET.get("month")
            year = request.GET.get("year")

            Dairy_milk = Milk.objects.filter(date__month=month,date__year=year).aggregate( Sum("amount") )["amount__sum"] or 0

            milk_sale = CustomerMilkRecord.objects.filter(date__month=month,date__year=year).aggregate(Sum("total_amount"))["total_amount__sum"] or 0

            product_sale = ProductSold.objects.filter(date__month=month,date__year=year).aggregate(Sum("total"))["total__sum"] or 0

            expense = Expense.objects.filter(date__month=month, date__year=year).aggregate( Sum("amount"))["amount__sum"] or 0
            
            total_income = Dairy_milk + milk_sale + product_sale

            profit = total_income - expense

            return Response({

                "status": "success",
                "month": month,
                "year": year,
                "total_milk": Dairy_milk,
                "total_sale": milk_sale,
                "total_product": product_sale,
                "total_expense": expense,
                "total_income": total_income,
                "profit": profit

            })
        except Exception as e:
            return Response({
                "msg":str(e)
            })