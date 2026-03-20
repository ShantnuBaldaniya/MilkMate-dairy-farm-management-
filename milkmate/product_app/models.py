from django.db import models



class MilkUse(models.Model):
    date = models.DateField()
    ANIMAL_CHOICES = (("cow", "Cow"),("buffalo", "Buffalo"),)
    animal_type = models.CharField(default='cow', max_length=10)
    quantity = models.FloatField()
    price = models.FloatField()
    total = models.FloatField()

    def __str__(self):
        return f"{self.animal_type} - {self.price}"

class Product(models.Model):
    CATEGORY = (("cow", "Cow"),("buffalo", "Buffalo"),)
    product_name = models.CharField(max_length=50)
    category = models.CharField(max_length=10, choices=CATEGORY)
    price = models.FloatField() 

    def __str__(self):
        return self.product_name
    
class ProductSold(models.Model):
    product = models.ForeignKey(Product, on_delete=models.CASCADE)
    date = models.DateField()
    quantity = models.FloatField()
    total = models.FloatField()

    def __str__(self):
        return f"{self.product.product_name} sold on {self.date}"

class WasteMilk(models.Model):
    date = models.DateField()
    product = models.ForeignKey(MilkUse, on_delete=models.CASCADE)
    quantity = models.FloatField()
    total = models.FloatField()

    def __str__(self):
        return  self.total
