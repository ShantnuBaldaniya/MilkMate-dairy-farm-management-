from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated

from customer_app.models import Customer,CustomerMilkRecord,MilkPrice
from .serializers import CustomerMilkRecordSerializer

class AddCustomerMilk(APIView):
    permission_classes=[IsAuthenticated]
    def post(self, request):
        data = request.data
        try:
            if not Customer.objects.filter(id=data["customer_id"]).exists():
                return Response({
                    "status": "fail",
                    "message": "Invalid customer id"
                })

            customer = Customer.objects.get(
                id=data["customer_id"]
            )

            if not MilkPrice.objects.filter(id=data["price_id"]).exists():
                return Response({
                    "status": "fail",
                    "message": "Invalid price id"
                })

            price_obj = MilkPrice.objects.get(
                id=data["price_id"]
            )
            shift = data["shift"]

            if shift not in ["morning", "evening"]:
                return Response({
                    "status": "fail",
                    "message": "Shift must be morning or evening"
                })

            count = CustomerMilkRecord.objects.filter(
                customer=customer,
                date=data["date"],
                shift=shift
            ).count()

            if count >= 1:
                return Response({
                    "status": "fail",
                    "message": "Already added for this shift"
                })

            price = price_obj.price_per_liter
            quantity = float(data["quantity"])
            total = price * quantity

            milk = CustomerMilkRecord.objects.create(

                customer=customer,
                price=price_obj,
                date=data["date"],
                shift=shift,
                quantity=quantity,
                total_amount=total

            )

            return Response({

                "status": "success",
                "message": "Milk record added",

                "data": {
                    "record_id": milk.id,
                    "customer_id": milk.customer.id,
                    "price_id": milk.price.id,
                    "shift": milk.shift,
                    "quantity": milk.quantity,
                    "total_amount": milk.total_amount

                }

            })

        except Exception as e:
            return Response({
                "status": "error",
                "message": str(e)
            })

class GetCustomerMilk(APIView):
    permission_classes=[IsAuthenticated]
    def get(self, request):

        try:

            records = CustomerMilkRecord.objects.all()

            if not records.exists():

                return Response({
                    "status": "fail",
                    "message": "No record found"
                })

            serializer = CustomerMilkRecordSerializer(
                records,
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
            
class GetCustomerMilkById(APIView):
    permission_classes=[IsAuthenticated]
    def get(self, request, id):

        try:

            if not CustomerMilkRecord.objects.filter(id=id).exists():

                return Response({
                    "status": "fail",
                    "message": "Not found"
                })

            record = CustomerMilkRecord.objects.get(id=id)

            serializer = CustomerMilkRecordSerializer(record)

            return Response({
                "status": "success",
                "data": serializer.data
            })

        except Exception:

            return Response({
                "status": "error",
                "message": "Internal server error"
            })
            
class UpdateCustomerMilk(APIView):
    permission_classes=[IsAuthenticated]
    def put(self, request, id):

        data = request.data

        try:

            if not CustomerMilkRecord.objects.filter(id=id).exists():

                return Response({
                    "status": "fail",
                    "message": "Not found"
                })

            record = CustomerMilkRecord.objects.get(id=id)

            quantity = float(data["quantity"])

            price = record.price.price_per_liter

            total = quantity * price

            record.quantity = quantity
            record.total_amount = total
            record.shift = data["shift"]
            record.date = data["date"]

            record.save()

            return Response({
                "status": "success",
                "message": "Updated"
            })

        except Exception:

            return Response({
                "status": "error",
                "message": "Internal server error"
            })
            
class DeleteCustomerMilk(APIView):
    permission_classes=[IsAuthenticated]
    def delete(self, request, id):

        try:

            if not CustomerMilkRecord.objects.filter(id=id).exists():

                return Response({
                    "status": "fail",
                    "message": "Not found"
                })

            record = CustomerMilkRecord.objects.get(id=id)

            record.delete()

            return Response({
                "status": "success",
                "message": "Deleted"
            })

        except Exception:

            return Response({
                "status": "error",
                "message": "Internal server error"
            })