from rest_framework import serializers
from farm_app.models import Breeding


class BreedingSerializer(serializers.ModelSerializer):

    class Meta:
        model = Breeding
        fields = "__all__"