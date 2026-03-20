from rest_framework import serializers
from farm_app.models import Animal

class AnimalSerializer(serializers.ModelSerializer):
    class Meta:
        model=Animal
        fields = "__all__"
        
        
        