from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from farm_app.models import Milk
from .serializers import MilkSerializer




# add milk record
class AddMilk(APIView):
    permission_classes=[IsAuthenticated]
    def post(self, request):

        data = request.data

        try:

            milk = Milk.objects.create(
                
                date=data["date"],
                shift=data["shift"],
                category=data["category"],
                total_milk=data["total_milk"],
                fat=data["fat"],
                amount=data.get("amount", 0)
            )

            return Response({
                "status": "success",
                "message": "Milk record added successfully",
                "data": {
                    "milk_id": milk.id,
                    "date": milk.date,
                    "shift": milk.shift,
                    "category": milk.category,
                    "total_milk": milk.total_milk,
                    "fat": milk.fat,
                    "amount": milk.amount
                }
            })

        except Exception:
            return Response({
                "status": "error",
                "message": "Internal server error"
            })
            
            
            
# get all milk record   
class GetMilk(APIView):
    permission_classes=[IsAuthenticated]
    def get(self, request):

        try:

            milk = Milk.objects.all()

            if not milk.exists():
                
                return Response({
                    "status": "fail",
                    "message": "No records found"
                })

            serializer = MilkSerializer(milk, many=True)

            return Response({
                "status": "success",
                "data": serializer.data
            })

        except Exception:
            return Response({
                "status": "error",
                "message": "Internal server error"
            })
    
    
    
# get milk record by id
class GetMilkRecord(APIView):
    permission_classes=[IsAuthenticated]
    def get(self, request, id):

        try:

            if not Milk.objects.filter(id=id).exists():
                
                return Response({
                    "status": "fail",
                    "message": "Record not found"
                })

            milk = Milk.objects.get(id=id)

            serializer = MilkSerializer(milk)

            return Response({
                "status": "success",
                "data": serializer.data
            })

        except Exception:
            return Response({
                "status": "error",
                "message": "Internal server error"
            })
    
    
    
# update milk record by id
class UpdateMilk(APIView):
    permission_classes=[IsAuthenticated]
    def put(self, request, id):

        data = request.data

        try:

            if not Milk.objects.filter(id=id).exists():
                return Response({
                    "status": "fail",
                    "message": "Record not found"
                })

            milk = Milk.objects.get(id=id)

            milk.date = data["date"]
            milk.shift = data["shift"]
            milk.category = data["category"]
            milk.total_milk = data["total_milk"]
            milk.fat = data["fat"]
            milk.amount = data.get("amount", milk.amount)

            milk.save()

            return Response({
                "status": "success",
                "message": "Milk record updated successfully"
            })

        except Exception:
            return Response({
                "status": "error",
                "message": "Internal server error"
            })
            
            
            
            
# delet record by id
class DeleteMilk(APIView):
    permission_classes=[IsAuthenticated]
    def delete(self, request, id):

        try:

            if not Milk.objects.filter(id=id).exists():
                return Response({
                    "status": "fail",
                    "message": "Record not found"
                })

            milk = Milk.objects.get(id=id)
            milk.delete()

            return Response({
                "status": "success",
                "message": "Milk record deleted successfully"
            })

        except Exception:
            return Response({
                "status": "error",
                "message": "Internal server error"
            })