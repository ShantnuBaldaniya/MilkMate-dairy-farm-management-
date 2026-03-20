from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated

from farm_app.models import Breeding
from farm_app.models import Animal
from .serializers import BreedingSerializer


# add breeding record
class AddBreed(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        data = request.data

        try:
            if not Animal.objects.filter(id=data["animal_id"]).exists():
                return Response({
                    "status": "fail",
                    "message": "Invalid animal ID"
                })

            Breeding.objects.create(
                animal_id=data["animal_id"],
                insemination_date=data["insemination_date"],
                status=data["status"],
                expected_calving_date=data["expected_calving_date"]
            )
            return Response({
                "status": "success",
                "message": "Breeding record added successfully"
            })
        except Exception as e:
            return Response({
                "status": "error",
                "message": str(e)
            })
            
# get breeding record
class GetBreedings(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        try:

            breeding = Breeding.objects.all()
            if breeding.exists():
                serializer = BreedingSerializer(breeding, many=True)

                return Response({
                    "status": "success",
                    "data": serializer.data
                })

            return Response({
                "status": "fail",
                "message": "No records found"
            })

        except Exception:
            return Response({
                "status": "error",
                "message": "Internal server error"
            })
 

#get breeding record by id           
class GetBreeding(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request, id):

        try:

            if not Breeding.objects.filter(id=id).exists():

                return Response({
                    "status": "fail",
                    "message": "Record not found"
                })

            breeding = Breeding.objects.get(id=id)

            serializer = BreedingSerializer(breeding)

            return Response({
                "status": "success",
                "data": serializer.data
            })

        except Exception:

            return Response({
                "status": "error",
                "message": "Internal server error"
            })
        
        
# update breediing
class UpdateBreeding(APIView):

    permission_classes = [IsAuthenticated]

    def put(self, request, id):

        data = request.data

        try:

            # record check
            if not Breeding.objects.filter(id=id).exists():
                return Response({
                    "status": "fail",
                    "message": "Record not found"
                })

            # only animal check
            if not Animal.objects.filter(id=data["animal_id"]).exists():
                return Response({
                    "status": "fail",
                    "message": "Invalid animal ID"
                })

            breeding = Breeding.objects.get(id=id)

            breeding.animal_id = data["animal_id"]
            breeding.insemination_date = data["insemination_date"]
            breeding.expected_calving_date = data["expected_calving_date"]

            breeding.save()

            return Response({
                "status": "success",
                "message": "Breeding record updated successfully"
            })

        except Exception:
            return Response({
                "status": "error",
                "message": "Internal server error"
            })

#delet breeding 
class DeleteBreeding(APIView):

    permission_classes = [IsAuthenticated]

    def delete(self, request, id):

        try:

            if not Breeding.objects.filter(id=id).exists():

                return Response({
                    "status": "fail",
                    "message": "Record not found"
                })

            breeding = Breeding.objects.get(id=id)
            breeding.delete()

            return Response({
                "status": "success",
                "message": "Breeding record deleted successfully"
            })

        except Exception:

            return Response({
                "status": "error",
                "message": "Internal server error"
            })