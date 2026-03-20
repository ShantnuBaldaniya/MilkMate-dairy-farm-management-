from product_app.models import MilkUse
from rest_framework import serializers

class MilkUseSerializer(serializers.ModelSerializer):

    class Meta:
        model = MilkUse
        fields = "__all__"