
# Create your models here.
from django.db import models

class Pet(models.Model):
    name = models.CharField(max_length=100)
    price = models.IntegerField()
    image = models.ImageField(upload_to="pets/")
    description=models.TextField()

    def __str__(self):
        return self.name
