from django.db import models


#add customer
class Customer(models.Model):
    
    name = models.CharField(max_length=100)
    mobile = models.CharField( max_length=15)
    address = models.CharField(max_length=255)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name



## price table for customer
class MilkPrice(models.Model):

    ANIMAL_CHOICES = (("cow", "Cow"),("buffalo", "Buffalo"),)
    animal_type = models.CharField(max_length=10,choices=ANIMAL_CHOICES)
    price_per_liter = models.FloatField()

    def __str__(self):
        return self.animal_type
    
    
    
## milk entry for customer
class CustomerMilkRecord(models.Model):

    SHIFT_CHOICES = (
        ("morning", "Morning"),
        ("evening", "Evening"),
    )

    customer = models.ForeignKey(Customer, on_delete=models.CASCADE)
    price = models.ForeignKey(MilkPrice, on_delete=models.CASCADE)
    date = models.DateField()
    shift = models.CharField(max_length=10, choices=SHIFT_CHOICES, default="morning")
    quantity = models.FloatField()
    total_amount = models.FloatField()

    def __str__(self):
        return str(self.customer)