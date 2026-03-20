from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated

from customer_app.models import Customer
from .serializers import CustomerSerializer


#add customer
class AddCustomer(APIView):
    permission_classes=[IsAuthenticated]
    def post(self, request):
        data = request.data

        try:
            if Customer.objects.filter(mobile=data["mobile"]).exists():
                return Response({
                    "status": "fail",
                    "message": "Mobile already exists"
                })

            customer = Customer.objects.create(
                name=data["name"],
                mobile=data["mobile"],
                address=data.get("address")
            )

            return Response({
                "status": "success",
                "message": "Customer added successfully",
                "data": {
                    "customer_id": customer.id,
                    "name": customer.name,
                    "mobile": customer.mobile,
                    "address": customer.address,
                    "created_at": customer.created_at
                }
            })

        except Exception:
            return Response({
                "status": "error",
                "message": "Internal server error"
            })
            


#get customer record
class GetCustomers(APIView):
    permission_classes=[IsAuthenticated]
    def get(self, request):

        try:

            customers = Customer.objects.all()

            if not customers.exists():

                return Response({
                    "status": "fail",
                    "message": "No customer found"
                })

            serializer = CustomerSerializer(
                customers,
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
 
 
 
# get customer by id   
class GetCustomer(APIView):
    permission_classes=[IsAuthenticated]
    def get(self, request, id):

        try:

            if not Customer.objects.filter(id=id).exists():

                return Response({
                    "status": "fail",
                    "message": "Customer not found"
                })

            customer = Customer.objects.get(id=id)

            serializer = CustomerSerializer(customer)

            return Response({
                "status": "success",
                "data": serializer.data
            })

        except Exception:

            return Response({
                "status": "error",
                "message": "Internal server error"
            })
 
 
# customer update by id           
class UpdateCustomer(APIView):
    permission_classes=[IsAuthenticated]
    def put(self, request, id):

        data = request.data

        try:

            if not Customer.objects.filter(id=id).exists():

                return Response({
                    "status": "fail",
                    "message": "Customer not found"
                })

            customer = Customer.objects.get(id=id)

            customer.name = data["name"]
            customer.mobile = data["mobile"]
            customer.address = data.get("address")

            customer.save()

            return Response({
                "status": "success",
                "message": "Customer updated successfully"
            })

        except Exception:

            return Response({
                "status": "error",
                "message": "Internal server error"
            })
 
 
# customer record delet by id       
class DeleteCustomer(APIView):
    permission_classes=[IsAuthenticated]
    def delete(self, request, id):

        try:

            if not Customer.objects.filter(id=id).exists():

                return Response({
                    "status": "fail",
                    "message": "Customer not found"
                })

            customer = Customer.objects.get(id=id)
            customer.delete()

            return Response({
                "status": "success",
                "message": "Customer deleted successfully"
            })

        except Exception:

            return Response({
                "status": "error",
                "message": "Internal server error"
            })
            
