from rest_framework.views import APIView
from rest_framework.response import Response

from rest_framework_simplejwt.tokens import RefreshToken
from user_app.models import Token
from user_app.models import User

class Login(APIView):
    def post(self,request):
        data=request.data
        try:
            mobile=data.get("mobile")
            password=data.get("password")
            if not User.objects.filter(mobile=mobile,password=password).exists():
                return Response({
                      "status": "fail",
                       "message": "Invalid mobile or password"
                })
            
            user=User.objects.get(
                mobile=data["mobile"],
                password=data["password"]
            )
            
           
            refresh = RefreshToken.for_user(user)

            access_token = str(refresh.access_token)
            
            Token.objects.create(
                user=user,
                token=access_token,
                is_active=True
            )
            return Response({
                 "status": "success",
                "user_id": user.id,
                "token": access_token,
                "refresh": str(refresh)
            })
        except Exception as e:
            return Response({
        "status": "error",
        "message": str(e)
    })