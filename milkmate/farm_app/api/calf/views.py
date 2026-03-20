from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated

from farm_app.models import Calf
from farm_app.models import Breeding
from .serializers import CalfSerializer

#add calf record
class AddCalf(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        data = request.data

        try:

            # check breeding id
            if not Breeding.objects.filter(id=data["breeding_id"]).exists():

                return Response({
                    "status": "fail",
                    "message": "Invalid breeding ID"
                })


            Calf.objects.create(
                breeding_id=data["breeding_id"],
                actual_calving_date=data["actual_calving_date"],
                calf_gender=data["calf_gender"]
            )


            return Response({
                "status": "success",
                "message": "Calf record added successfully"
            })

        except Exception:

            return Response({
                "status": "error",
                "message": "Internal server error"
            })
 
# get all calf record            
class GetCalfs(APIView):
    permission_classes=[IsAuthenticated]
    def get(self,request):
        try:
            if not Calf.objects.filter():
                return self.response({
                    "status": "fail",
                     "message": "No records found"

                })
                
            calf=Calf.objects.all()
            serializer=CalfSerializer(calf,many=True)
            
            return Response({
                 "status": "success",
                 "message":serializer.data
            })
        except Exception as e:
            return Response({
                    "status": "error",
                    "message": "Internal server error"
            })
 
#get calf by id           
class GetCalf(APIView):
    permission_classes=[IsAuthenticated]
    def get(self,id,request):
        
        try:
            
            if not Calf.objects.filter(id=id).exists():
                return Response({
                     "status": "fail",
                     "message": "No records found"
                })
                
            
            calf = calf.objects.get(id=id)

            serializer = CalfSerializer(calf)

            return Response({
                    "status": "success",
                    "data": serializer.data
                })
        except Exception as e:
            return Response({
                    "status": "error",
                    "message": "Internal server error"
            })