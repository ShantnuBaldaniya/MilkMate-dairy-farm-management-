from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.db.models import Sum
from customer_app.models import CustomerMilkRecord
from product_app.models import ProductSold
from farm_app.models import Expense,Milk


# total milk amount count
class TotalMilk(APIView):
    permission_classes=[IsAuthenticated]
    def get(self, request):

        try:
            total_qty = Milk.objects.aggregate(Sum("total_milk"))["total_milk__sum"] or 0
            total_amount =Milk.objects.aggregate(Sum("amount"))["amount__sum"] or 0

            return Response({
                "status": "success",
                "total_milk_quantity": total_qty,
                "total_milk_amount": total_amount

            })
        except Exception as e:
            return Response({
                "status": "error",
                "message": str(e)

            })
            

#total sale milk amount count
class TotalSaleMilk(APIView):
    permission_classes=[IsAuthenticated]

    def get(self, request):
        try:
            total_sale = CustomerMilkRecord.objects.aggregate(Sum("total_amount"))["total_amount__sum"] or 0
            return Response({
                "status": "success",
                "total_sale_amount": total_sale
            })

        except Exception as e:

            return Response({
                "status": "error",
                "message": str(e)
            })
            
            
# amount count customer wise           
class CustomerTotal(APIView):
    permission_classes =[IsAuthenticated]
    def get(self, request):
        try:
            data = CustomerMilkRecord.objects.values("customer__id","customer__name").annotate(
                total_qty=Sum("quantity"),
                total_amount=Sum("total_amount")
            )
            return Response({
                "status": "success",
                "data": data
            })

        except Exception as e:
            return Response({
                "status": "error",
                "message": str(e)

        }
   )
            


# count product sold amount
class TotalProductSale(APIView):
    permission_classes=[IsAuthenticated]
    def get(self, request):
        try:
            total_product = ProductSold.objects.aggregate(
                Sum("total")
            )["total__sum"] or 0

            return Response({
                "status": "success",
                "total_product_amount": total_product
            })

        except Exception as e:
            return Response({
                "status": "error",
                "message": str(e)

            })


# count produt wise            
class ProductTotal(APIView):
    permission_classes=[IsAuthenticated]
    def get(self, request):
        try:
            data = ProductSold.objects.values("product__id","product__product_name").annotate(
                total_qty=Sum("quantity"),
                total_amount=Sum("total")
            )
            return Response({
                "status": "success",
                "data": data

            })

        except Exception as e:
            return Response({
                "status": "error",
                "message": str(e)
            })
 
 
# count total expenses           
class TotalExpense(APIView):
    permission_classes=[IsAuthenticated]
    def get(self, request):
        try:
            total_expense = Expense.objects.aggregate(Sum("amount"))["amount__sum"] or 0

            return Response({
                "status": "success",
                "total_expense": total_expense

            })

        except Exception as e:
            return Response({
                "status": "error",
                "message": str(e)

            })


# count expenses category wise
class ExpenseCategoryTotal(APIView):
    permission_classes=[IsAuthenticated]
    def get(self, request):
        try:
            data = Expense.objects.values("category__id","category__category_name").annotate(
                total_amount=Sum("amount")
            )
            return Response({
                "status": "success",
                "data": data
            })

        except Exception as e:
            return Response({
                "status": "error",
                "message": str(e)

            })
        

# count total income
class TotalIncome(APIView):
    permission_classes=[IsAuthenticated]
    def get(self, request):

        try:
            Dairy_milk=Milk.objects.aggregate(Sum("amount"))["amount__sum"] or 0
            milk_sale = CustomerMilkRecord.objects.aggregate(Sum("total_amount") )["total_amount__sum"] or 0
            product_sale = ProductSold.objects.aggregate(Sum("total") )["total__sum"] or 0

            total_income = {
                            "total_sale_milk": milk_sale,
                            "total_product_sale": product_sale,
                            "dairy_milk": Dairy_milk,
                            "total_income": milk_sale + product_sale + Dairy_milk
                            }
            
            return Response({

                "status": "success",
                "total_income": total_income

            })

        except Exception as e:
            return Response({
                "status": "error",
                "message": str(e)
            })