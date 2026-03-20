from rest_framework import serializers
from product_app.models import ProductSold


class ProductSoldSerializer(serializers.ModelSerializer):

    class Meta:
        model = ProductSold
        fields = "__all__"