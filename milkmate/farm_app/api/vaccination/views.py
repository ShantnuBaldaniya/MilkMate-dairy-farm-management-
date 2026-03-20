from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated

from farm_app.models import Vaccination, Animal
from .serializers import VaccinationSerializer


#add vaccination
class AddVaccination(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        try:
            data = request.data

            animal = Animal.objects.filter(id=data["animal_id"]).first()

            if not animal:
                return Response({
                    "status": "fail",
                    "message": "Invalid animal id"
                })

            Vaccination.objects.create(
                animal_id = animal,
                vaccine_name=data["vaccine_name"],
                vaccination_date=data["vaccination_date"],
                next_due_date=data["next_due_date"]
            )

            return Response({
                "status": "success",
                "message": "Vaccination record added successfully"
            })

        except Exception as e:
            return Response({
                "status": "error",
                "message": str(e)
            })
# get all
class GetVaccinations(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        try:
            data = Vaccination.objects.all()
            serializer = VaccinationSerializer(data, many=True)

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
class GetVaccination(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request, id):

        try:
            data = Vaccination.objects.get(id=id)
            serializer = VaccinationSerializer(data)

            return Response({
                "status": "success",
                "data": serializer.data
            })

        except Vaccination.DoesNotExist:
            return Response({
                "status": "fail",
                "message": "Record not found"
            })

        except Exception:
            return Response({
                "status": "error",
                "message": "Internal server error"
            })


# Update
class UpdateVaccination(APIView):

    permission_classes = [IsAuthenticated]

    def put(self, request, id):

        try:
            data = request.data
            vaccination = Vaccination.objects.get(id=id)

            if "animal_id" in data:
                animal = Animal.objects.filter(id=data["animal_id"]).first()
                if not animal:
                    return Response({
                        "status": "fail",
                        "message": "Invalid animal id"
                    })
                vaccination.animal_id = animal

            vaccination.vaccine_name = data.get("vaccine_name", vaccination.vaccine_name)
            vaccination.vaccination_date = data.get("vaccination_date", vaccination.vaccination_date)
            vaccination.next_due_date = data.get("next_due_date", vaccination.next_due_date)

            vaccination.save()

            return Response({
                "status": "success",
                "message": "Vaccination updated successfully"
            })

        except Vaccination.DoesNotExist:
            return Response({
                "status": "fail",
                "message": "Record not found"
            })

        except Exception as e:
            return Response({
                "status": "error",
                "message": str(e)
            })

# delete
class DeleteVaccination(APIView):

    permission_classes = [IsAuthenticated]

    def delete(self, request, id):

        try:
            vaccination = Vaccination.objects.get(id=id)
            vaccination.delete()

            return Response({
                "status": "success",
                "message": "Vaccination deleted successfully"
            })

        except Vaccination.DoesNotExist:
            return Response({
                "status": "fail",
                "message": "Record not found"
            })

        except Exception:
            return Response({
                "status": "error",
                "message": "Internal server error"
            })