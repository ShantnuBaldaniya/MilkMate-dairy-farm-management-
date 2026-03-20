from django.db import models


# user registration details
class User(models.Model):

    name = models.CharField(max_length=50)
    mobile = models.CharField(max_length=12, unique=True)
    password = models.CharField(max_length=100)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name

## token details
class Token(models.Model):

    user = models.ForeignKey(User,on_delete=models.CASCADE)
    token = models.CharField(max_length=500)
    created_at = models.DateTimeField(auto_now_add=True)
    is_active = models.BooleanField(default=True )
    
    def __str__(self):
        return str(self.token)