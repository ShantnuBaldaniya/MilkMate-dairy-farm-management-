from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated

from product_app.models import Product, ProductSold, MilkUse, WasteMilk
from .serializers import ProductSerializer


# add sold product
class AddProduct(APIView):
    permission_classes=[IsAuthenticated]
    def post(self, request):
        data = request.data
        try:
            if Product.objects.filter(product_name=data["product_name"]).exists():

                return Response({
                    "status": "fail",
                    "message": "Product already exists"
                })

            product = Product.objects.create(
                product_name=data["product_name"],
                category=data["category"],
                price=data["price"]
            )

            return Response({

                "status": "success",
                "message": "Product added successfully",

                "data": {
                    "product_id": product.id,
                    "product_name": product.product_name,
                    "price": product.price
                }

            })

        except Exception:

            return Response({
                "status": "error",
                "message": "Internal server error"
            })
            

# get  product
class GetProducts(APIView):
    permission_classes=[IsAuthenticated]
    def get(self, request):
        try:
            products = Product.objects.all()

            if not products.exists():

                return Response({
                    "status": "fail",
                    "message": "No product found"
                })

            serializer = ProductSerializer(products, many=True)

            return Response({
                "status": "success",
                "data": serializer.data
            })

        except Exception:

            return Response({
                "status": "error",
                "message": "Internal server error"
            })
 

           
# update product          
class UpdateProduct(APIView):
    permission_classes=[IsAuthenticated]
    def put(self, request, id):

        data = request.data

        try:

            if not Product.objects.filter(id=id).exists():

                return Response({
                    "status": "fail",
                    "message": "Product not found"
                })

            product = Product.objects.get(id=id)

            product.product_name = data["product_name"]
            product.category = data["category"]
            product.price = data["price"]

            product.save()

            return Response({
                "status": "success",
                "message": "Product updated successfully"
            })

        except Exception:

            return Response({
                "status": "error",
                "message": "Internal server error"
            })
 
 
# delet sold product by id   
class DeleteProduct(APIView):
    permission_classes=[IsAuthenticated]
    def delete(self, request, id):

        try:

            if not Product.objects.filter(id=id).exists():

                return Response({
                    "status": "fail",
                    "message": "Product not found"
                })

            product = Product.objects.get(id=id)

            product.delete()

            return Response({
                "status": "success",
                "message": "Product deleted successfully"
            })

        except Exception:

            return Response({
                "status": "error",
                "message": "Internal server error"
            })