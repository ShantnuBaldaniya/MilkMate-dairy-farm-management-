from django.db import models

# report details
class Report(models.Model):

    month = models.IntegerField()
    year = models.IntegerField()
    total_milk_income = models.FloatField()
    total_product_income = models.FloatField()
    total_expense = models.FloatField()
    total_income = models.FloatField()
    profit = models.FloatField()

    def __str__(self):
        return f"{self.month}-{self.year}"