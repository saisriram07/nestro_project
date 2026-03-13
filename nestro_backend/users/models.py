"""
Users App - Models
Custom User model for PG Owners
"""
from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    """
    Custom User model for PG/Hostel Owners.
    Extends Django's AbstractUser with additional fields.
    """
    name = models.CharField(max_length=150, help_text="Full name of the owner")
    phone = models.CharField(max_length=15, unique=True, help_text="Phone number")
    email = models.EmailField(unique=True, help_text="Email address")

    # Use email as the login field
    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['username', 'name', 'phone']

    class Meta:
        db_table = 'users'
        verbose_name = 'User'
        verbose_name_plural = 'Users'
        ordering = ['-date_joined']

    def __str__(self):
        return f"{self.name} ({self.email})"
