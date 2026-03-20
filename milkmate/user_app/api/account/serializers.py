from rest_framework import serializers
from user_app.models import User

class RegistrationSerializer(serializers.Modelserializer):
    class Meta:
        field='__all__'
        model=User
        