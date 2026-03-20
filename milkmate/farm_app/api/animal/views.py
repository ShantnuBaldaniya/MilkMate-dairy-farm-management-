from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated

from farm_app.models import Animal
from .serializers import AnimalSerializer



## Add Animal 
class AddAnimal(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):

        try:

            data = request.data

            if Animal.objects.filter(
                ear_tag_number=data["ear_tag_number"]
            ).exists():

                return Response({
                    "status": "fail",
                    "message": "Ear tag number already exists"
                })

            animal = Animal.objects.create(

                ear_tag_number=data["ear_tag_number"],
                animal_type=data["animal_type"],
                breed=data["breed"],
                age=data["age"],
                purchase_date=data["purchase_date"]

            )

            return Response({

                "status": "success",
                "message": "Animal added successfully",

                "data": {
                    "animal_id": animal.id,
                    "ear_tag_number": animal.ear_tag_number,
                    "animal_type": animal.animal_type,
                    "breed": animal.breed,
                    "age": animal.age,
                    "purchase_date": animal.purchase_date
                }

            })

        except Exception as e:

            return Response({
                "status": "error",
                "message": "Internal server error"
            })
            
## Get Animal 

class GetAnimals(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):

        try:
            animals=Animal.objects.all()
            serializer=AnimalSerializer(animals,many=True)
            
            return Response({
                'status':'success',
                'data':serializer.data
                
            })
        except Exception as e:
            return Response({
                "status": "fail",
                "message": str(e)
            })
            
            
## Get Animal BY Id
class GetAnimal(APIView):
    permission_classes=[IsAuthenticated]
    
    def get(self,request,id):
        
        try:
            
            animal=Animal.objects.get(id=id)
            serializer=AnimalSerializer(animal)
            
            return Response({
               "status": "success",
                "data": serializer.data
            })
        except Exception as e:
            return Response({
                "status": "error",
                "message": "Internal server error"
            })
        
## Update Animal

class UpdateAnimal(APIView):

    permission_classes = [IsAuthenticated]

    def put(self, request, id):

        try:

            data = request.data

            animal = Animal.objects.get(id=id)

            animal.ear_tag_number = data.get("ear_tag_number", animal.ear_tag_number)
            animal.animal_type = data.get("animal_type", animal.animal_type)
            animal.breed = data.get("breed", animal.breed)
            animal.age = data.get("age", animal.age)
            animal.purchase_date = data.get("purchase_date", animal.purchase_date)

            animal.save()

            return Response({
                "status": "success",
                "message": "Animal updated successfully"
            })

        except Animal.DoesNotExist:

            return Response({
                "status": "fail",
                "message": "Animal not found"
            })

        except Exception:

            return Response({
                "status": "error",
                "message": "Internal server error"
            })

## Delet Animal by Id 

class DeleteAnimal(APIView):

    permission_classes = [IsAuthenticated]

    def delete(self, request, id):

        try:

            animal = Animal.objects.get(id=id)

            animal.delete()

            return Response({
                "status": "success",
                "message": "Animal deleted successfully"
            })

        except Animal.DoesNotExist:

            return Response({
                "status": "fail",
                "message": "Animal not found"
            })

        except Exception:

            return Response({
                "status": "error",
                "message": "Internal server error"
            })