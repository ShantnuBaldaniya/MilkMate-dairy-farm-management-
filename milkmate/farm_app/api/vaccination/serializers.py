from rest_framework import serializers
from farm_app.models import Vaccination

class VaccinationSerializer(serializers.ModelSerializer):

    class Meta:
        model = Vaccination
        fields = "__all__"