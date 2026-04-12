from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework_simplejwt.tokens import RefreshToken
from user_app.models import User

class Login(APIView):
    def post(self, request):

        try:
            mobile = request.data.get("mobile")
            password = request.data.get("password")

            if not mobile or not password:
                return Response({
                    "status": "fail",
                    "message": "mobile and password required"
                })

            user = User.objects.filter(username=mobile).first()

            if not user or not user.check_password(password):
                return Response({
                    "status": "fail",
                    "message": "Invalid mobile or password"
                })

            refresh = RefreshToken.for_user(user)
            access_token = str(refresh.access_token)

            return Response({
                "status": "success",
                "message": "Login successful",
                "token": access_token,
                "data": {
                    "user_id": user.id,
                    "name": user.first_name
                }
            })

        except Exception as e:

            return Response({
                "status": "error",
                "message": "Internal server error"
            })