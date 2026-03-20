from rest_framework import serializers
from farm_app.models import Calf

class CalfSerializer(serializers.ModelSerializer):
    class Meta:
        model = Calf
        fields = '__all__'