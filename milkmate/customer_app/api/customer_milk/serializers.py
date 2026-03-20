from rest_framework import serializers
from customer_app.models import CustomerMilkRecord

class CustomerMilkRecordSerializer(serializers.ModelSerializer):
    class Meta:
        model = CustomerMilkRecord
        fields = "__all__"