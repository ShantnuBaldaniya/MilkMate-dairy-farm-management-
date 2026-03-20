from product_app.models import WasteMilk
from rest_framework import serializers

class WasteMilkSerializer(serializers.ModelSerializer):

    class Meta:
        model = WasteMilk
        fields = "__all__"