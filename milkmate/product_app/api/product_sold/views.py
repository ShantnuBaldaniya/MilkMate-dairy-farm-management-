from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from .serializers import ProductSoldSerializer
from product_app.models import Product, ProductSold



# add sold product
class AddProductSale(APIView):
    permission_classes=[IsAuthenticated]
    def post(self, request):

        data = request.data
        try:
            if not Product.objects.filter(id=data["product_id"]).exists():
                return Response({
                    "status": "fail",
                    "message": "Invalid product id"
                })

            product = Product.objects.get(
                id=data["product_id"]
            )

            quantity = float(data["quantity"])
            price = product.price
            total = price * quantity
            sale = ProductSold.objects.create(

                product=product,
                date=data["date"],
                quantity=quantity,
                total=total

            )

            return Response({

                "status": "success",
                "message": "Sale added successfully",
                "data": {

                    "sale_id": sale.id,
                    "product_id": sale.product.id,
                    "quantity": sale.quantity,
                    "total": sale.total
                }
            })
        except Exception as e:
            return Response({
                "status": "error",
                "message": str(e)
            })

# get all Product 
class GetProductSale(APIView):
    permission_classes=[IsAuthenticated]
    def get(self, request):

        try:
            sales = ProductSold.objects.all()
            if not sales.exists():

                return Response({
                    "status": "fail",
                    "message": "No sale record found"
                })

            serializer = ProductSoldSerializer(
                sales,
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
            
  
            
# get by id           
class GetProductSaleById(APIView):
    permission_classes=[IsAuthenticated]
    def get(self, request, id):

        try:

            if not ProductSold.objects.filter(id=id).exists():

                return Response({
                    "status": "fail",
                    "message": "Sale record not found"
                })

            sale = ProductSold.objects.get(id=id)

            serializer = ProductSoldSerializer(sale)

            return Response({
                "status": "success",
                "data": serializer.data
            })

        except Exception:

            return Response({
                "status": "error",
                "message": "Internal server error"
            })


#Update sold product   
class UpdateProductSale(APIView):
    permission_classes=[IsAuthenticated]
    def put(self, request, id):
        data = request.data
        try:
            if not ProductSold.objects.filter(id=id).exists():
                return Response({
                    "status": "fail",
                    "message": "Sale record not found"
                })

            sale = ProductSold.objects.get(id=id)

            product = Product.objects.get(
                id=data["product_id"]
            )

            quantity = float(data["quantity"])
            total = product.price * quantity

            sale.product = product
            sale.date = data["date"]
            sale.quantity = quantity
            sale.total = total

            sale.save()

            return Response({
                "status": "success",
                "message": "Sale updated successfully"
            })

        except Exception:

            return Response({
                "status": "error",
                "message": "Internal server error"
            })



#delet Product    
class DeleteProductSale(APIView):
    permission_classes=[IsAuthenticated]
    def delete(self, request, id):

        try:

            if not ProductSold.objects.filter(id=id).exists():

                return Response({
                    "status": "fail",
                    "message": "Sale record not found"
                })

            sale = ProductSold.objects.get(id=id)

            sale.delete()

            return Response({
                "status": "success",
                "message": "Sale deleted successfully"
            })

        except Exception:

            return Response({
                "status": "error",
                "message": "Internal server error"
            })