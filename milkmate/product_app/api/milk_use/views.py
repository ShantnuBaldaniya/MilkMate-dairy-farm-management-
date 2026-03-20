from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated

from product_app.models import MilkUse
from .serializers import MilkUseSerializer

# add milk 
class AddMilkUse(APIView):
    permission_classes=[IsAuthenticated]
    def post(self, request):

        data = request.data

        try:

            quantity = float(data["quantity"])
            price = float(data["price"])

            total = quantity * price

            milk = MilkUse.objects.create(

                date=data["date"],
                animal_type=data["animal_type"],
                quantity=quantity,
                price=price,
                total=total

            )

            return Response({

                "status": "success",
                "message": "Milk use added",

                "data": {

                    "id": milk.id,
                    "total": milk.total

                }

            })

        except Exception as e:

            return Response({
                "status": "error",
                "message": str(e)
            })
            
            
            
# get milk list      
class GetMilkUse(APIView):
    permission_classes=[IsAuthenticated]
    def get(self, request):

        try:

            milk = MilkUse.objects.all()

            if not milk.exists():

                return Response({
                    "status": "fail",
                    "message": "No record found"
                })

            serializer = MilkUseSerializer(
                milk,
                many=True
            )

            return Response({
                "status": "success",
                "data": serializer.data
            })

        except Exception:

            return Response({
                "status": "error",
                "message": "Internal server error"
            })



# get milk list by id
class GetMilkUseById(APIView):
    permission_classes=[IsAuthenticated]
    def get(self, request, id):

        try:

            if not MilkUse.objects.filter(id=id).exists():

                return Response({
                    "status": "fail",
                    "message": "Record not found"
                })

            milk = MilkUse.objects.get(id=id)

            serializer = MilkUseSerializer(milk)

            return Response({
                "status": "success",
                "data": serializer.data
            })

        except Exception:

            return Response({
                "status": "error",
                "message": "Internal server error"
            })
 
 
# update    
class UpdateMilkUse(APIView):
    permission_classes=[IsAuthenticated]
    def put(self, request, id):

        data = request.data

        try:

            if not MilkUse.objects.filter(id=id).exists():

                return Response({
                    "status": "fail",
                    "message": "Not found"
                })

            milk = MilkUse.objects.get(id=id)

            quantity = float(data["quantity"])
            price = float(data["price"])

            total = quantity * price

            milk.date = data["date"]
            milk.animal_type = data["animal_type"]
            milk.quantity = quantity
            milk.price = price
            milk.total = total

            milk.save()

            return Response({
                "status": "success",
                "message": "Updated"
            })

        except Exception:

            return Response({
                "status": "error",
                "message": "Internal server error"
            })
        
 
# delet   
class DeleteMilkUse(APIView):
    permission_classes=[IsAuthenticated]
    def delete(self, request, id):

        try:

            if not MilkUse.objects.filter(id=id).exists():

                return Response({
                    "status": "fail",
                    "message": "Not found"
                })

            milk = MilkUse.objects.get(id=id)

            milk.delete()

            return Response({
                "status": "success",
                "message": "Deleted"
            })

        except Exception:

            return Response({
                "status": "error",
                "message": "Internal server error"
            })