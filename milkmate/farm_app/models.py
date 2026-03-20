from django.db import models


#add animal
class Animal(models.Model):
    
    ear_tag_number = models.CharField(max_length=50, unique=True)
    animal_type = models.CharField(max_length=20)
    breed = models.CharField(max_length=100)
    age = models.IntegerField()
    purchase_date = models.DateField()

    def __str__(self):
        return self.ear_tag_number

## add dairy-milk
class Milk(models.Model):

    SHIFT = (("morning", "Morning"),("evening", "Evening"), )
    CATEGORY = (("cow", "Cow"),("buffalo", "Buffalo"), )
    date = models.DateField()
    shift = models.CharField(max_length=10,choices=SHIFT)
    category = models.CharField(max_length=10,choices=CATEGORY )
    total_milk = models.FloatField()
    fat = models.FloatField()
    amount = models.FloatField()

    def __str__(self):
        return str(self.id)


## add vaccination 
class Vaccination(models.Model):

    animal = models.ForeignKey(Animal,on_delete=models.CASCADE)
    vaccine_name = models.CharField(max_length=100)
    vaccination_date = models.DateField()
    next_due_date = models.DateField()

    def __str__(self):
         return str(self.vaccine_name)
 
 
## add breeding record
class Breeding(models.Model):

    STATUS_CHOICES = (("pending", "Pending"), ("yes", "Yes"),("no", "No"),)
    animal = models.ForeignKey(Animal,on_delete=models.CASCADE)
    insemination_date = models.DateField()
    status = models.CharField(max_length=10,choices=STATUS_CHOICES)
    expected_calving_date = models.DateField( null=True, blank=True )

    def __str__(self):
        return str(self.animal)
    
## add calf record
class Calf(models.Model):
    
    GENDER=(('male','Male'),('female','Female'),)
    breeding=models.ForeignKey(Breeding,on_delete=models.CASCADE)
    actual_calving_date=models.DateField()
    calf_gender=models.CharField(max_length=10,choices=GENDER)
    
    def __str__(self):
        return str(self.actual_calving_date)


## expense category
class ExpenseCategory(models.Model):

    category_name = models.CharField(max_length=50)

    def __str__(self):
        return self.category_name
  


## add expense
class Expense(models.Model):

    category = models.ForeignKey(ExpenseCategory,on_delete=models.CASCADE)
    amount = models.FloatField()
    date = models.DateField()
    description = models.TextField(null=True,blank=True)

    def __str__(self):
        return str(self.category)