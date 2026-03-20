from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated

from product_app.models import WasteMilk, MilkUse
from .serializers import WasteMilkSerializer




# add waste milk
class AddWasteMilk(APIView):
    permission_classes=[IsAuthenticated]
    def post(self, request):
        data = request.data
        try:
            if not MilkUse.objects.filter(id=data["milk_id"]).exists():
                return Response({
                    "status": "fail",
                    "message": "Invalid milk id"
                })

            milk = MilkUse.objects.get(id=data["milk_id"])
            quantity = float(data["quantity"])
            price = milk.price
            total = quantity * price
            waste = WasteMilk.objects.create(
                product=milk,
                date=data["date"],
                quantity=quantity,
                total=total

            )
            return Response({
                "status": "success",
                "message": "Waste added",
                "data": {
                    "id": waste.id,
                    "total": waste.total
                }

            })

        except Exception as e:
            return Response({
                "status": "error",
                "message": str(e)
            })




# get waste milk
class GetWasteMilk(APIView):
    permission_classes=[IsAuthenticated]
    def get(self, request):
        try:
            waste = WasteMilk.objects.all()

            if not waste.exists():

                return Response({
                    "status": "fail",
                    "message": "No record"
                })

            serializer = WasteMilkSerializer(waste,many=True)
            return Response({
                "status": "success",
                "data": serializer.data
            })

        except Exception:

            return Response({
                "status": "error",
                "message": "Internal server error"
            })





#get waste milk by id
class GetWasteMilkById(APIView):
    permission_classes=[IsAuthenticated]
    def get(self, request, id):

        try:

            if not WasteMilk.objects.filter(id=id).exists():
                return Response({
                    "status": "fail",
                    "message": "Not found"
                })

            waste = WasteMilk.objects.get(id=id)
            serializer = WasteMilkSerializer(waste)

            return Response({
                "status": "success",
                "data": serializer.data
            })

        except Exception:
            return Response({
                "status": "error",
                "message": "Internal server error"
            })
    
    
# delet waste milk by id
class DeleteWasteMilk(APIView):
    permission_classes=[IsAuthenticated]
    def delete(self, request, id):
        try:
            if not WasteMilk.objects.filter(id=id).exists():

                return Response({
                    "status": "fail",
                    "message": "Not found"
                })

            waste = WasteMilk.objects.get(id=id)
            waste.delete()
            return Response({
                "status": "success",
                "message": "Deleted"
            })

        except Exception:
            return Response({
                "status": "error",
                "message": "Internal server error"
            })