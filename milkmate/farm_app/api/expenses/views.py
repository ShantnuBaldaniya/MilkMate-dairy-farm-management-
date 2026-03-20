from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated

from farm_app.models import ExpenseCategory, Expense
from .serializers import ExpenseCategorySerializer, ExpenseSerializer


# add expense category
class AddExpenseCategory(APIView):
    
    permission_classes = [IsAuthenticated]

    def post(self, request):

        data = request.data

        try:

            if ExpenseCategory.objects.filter(category_name=data["category_name"] ).exists():

                return Response({
                    "status": "fail",
                    "message": "Category already exists"
                })

            category = ExpenseCategory.objects.create(category_name=data["category_name"] )

            return Response({
                "status": "success",
                "message": "Category added successfully",
                "data": {
                    "category_id": category.id,
                    "category_name": category.category_name
                }
            })

        except Exception:
            return Response({
                "status": "error",
                "message": "Internal server error"
            })
            
#get expensecategory 
class GetExpenseCategory(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        try:

            category = ExpenseCategory.objects.all()

            if category.exists():

                serializer = ExpenseCategorySerializer(category,many=True)

                return Response({
                    "status": "success",
                    "data": serializer.data
                })

            return Response({
                "status": "fail",
                "message": "No category found"
            })

        except Exception:

            return Response({
                "status": "error",
                "message": "Internal server error"
            })
    
    
            
# Add Expense category wise
class AddExpense(APIView):
    permission_classes=[IsAuthenticated]
    def post(self, request):

        data = request.data

        try:

            if not ExpenseCategory.objects.filter(
                id=data["category_id"]
            ).exists():

                return Response({
                    "status": "fail",
                    "message": "Invalid category id"
                })

            category = ExpenseCategory.objects.get(
                id=data["category_id"]
            )

            Expense.objects.create(
                category=category,
                amount=data["amount"],
                date=data["date"],
                description=data.get("description")
            )

            return Response({
                "status": "success",
                "message": "Expense added successfully"
            })

        except Exception as e:

            return Response({
                "status": "error",
                "message": str(e)
            })
 
# Get Expenses all   
class GetExpenses(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        try:

            expenses = Expense.objects.all()

            if not expenses.exists():
                return Response({
                    "status": "fail",
                    "message": "No expenses found"
                })

            result = {}

            for exp in expenses:

                cat = exp.category.category_name

                if cat not in result:
                    result[cat] = []

                result[cat].append({
                    "expense_id": exp.id,
                    "amount": exp.amount,
                    "date": exp.date,
                    "description": exp.description
                })

            return Response({
                "status": "success",
                "data": result
            })

        except Exception:
            return Response({
                "status": "error",
                "message": "Internal server error"
            })
  
  
# get expenses by id  
class GetExpense(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request, id):

        try:

            if not Expense.objects.filter(id=id).exists():

                return Response({
                    "status": "fail",
                    "message": "Expense not found"
                })

            expense = Expense.objects.get(id=id)

            serializer = ExpenseSerializer(expense)

            return Response({
                "status": "success",
                "data": serializer.data
            })

        except Exception:

            return Response({
                "status": "error",
                "message": "Internal server error"
            })
   
   

#update expenses     
class UpdateExpense(APIView):

    permission_classes = [IsAuthenticated]

    def put(self, request, id):

        data = request.data

        try:

            if not Expense.objects.filter(id=id).exists():

                return Response({
                    "status": "fail",
                    "message": "Expense not found"
                })

            if not ExpenseCategory.objects.filter(id=data["category_id"]).exists():

                return Response({
                    "status": "fail",
                    "message": "Invalid category id"
                })

            expense = Expense.objects.get(id=id)

            expense.category.id = data["category_id"]
            expense.amount = data["amount"]
            expense.date = data["date"]
            expense.description = data.get("description")

            expense.save()

            return Response({
                "status": "success",
                "message": "Expense updated successfully"
            })

        except Exception:

            return Response({
                "status": "error",
                "message": "Internal server error"
            })
  
  
  
# delet expense   
class DeleteExpense(APIView):

    permission_classes = [IsAuthenticated]

    def delete(self, request, id):

        try:

            if not Expense.objects.filter(id=id).exists():

                return Response({
                    "status": "fail",
                    "message": "Expense not found"
                })

            expense = Expense.objects.get(id=id)

            expense.delete()

            return Response({
                "status": "success",
                "message": "Expense deleted successfully"
            })

        except Exception:

            return Response({
                "status": "error",
                "message": "Internal server error"
            })