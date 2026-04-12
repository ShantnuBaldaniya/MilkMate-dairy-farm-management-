from rest_framework.views import APIView
from rest_framework.response import Response
from user_app.models import UserTable
from django.contrib.auth.hashers import make_password
from django.contrib.auth.models import User


class Registration(APIView):
    def post(self, request):

        try:

            data = request.data
            name = data.get("name")
            mobile = data.get("mobile")
            password = data.get("password")

            if not name or not mobile or not password:
                return Response({
                    "status": "fail",
                    "message": "name, mobile, password required"
                })

            if UserTable.objects.filter(mobile=mobile).exists():
                return Response({
                    "status":"fail",
                    "message":"Mobile already exists"
                })

            django_user = User.objects.create_user(
                username=mobile,
                password=password,
                first_name=name
            )

            user = UserTable.objects.create(
                user=django_user,
                name=name,
                mobile=mobile,
                password=password
            )

            return Response({
                "status":"success",
                "message":"User registered successfully",
                "data": {
                    "user_id": user.id,
                    "name": user.name,
                    "mobile": user.mobile,
                    "created_at": user.created_at
                }
            })

        except Exception as e:

            return Response({
                "status": "error",
                "message": "Internal server error"
            })