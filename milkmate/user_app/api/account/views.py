from rest_framework.views import APIView
from rest_framework.response import Response
from user_app.models import User


class Registration(APIView):
    def post(self,request):
        data=request.data
        try:
            if User.objects.filter(mobile=data['mobile']).exists():
                return Response({
                    "status": "fail",
                    "message": "Mobile already exists"
                })
            
            User.objects.create(
                name=data["name"],
                mobile=data["mobile"],
                password=data["password"]
                
            )
           
            return Response({
                "status": "success",
                "message": "User registered successfully"
            })

        except Exception:

            return Response({
                "status": "error",
                "message": "Internal server error"
            })