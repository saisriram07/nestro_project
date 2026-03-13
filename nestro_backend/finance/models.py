from django.db import models
from django.conf import settings
from pg_management.models import PG
from tenants.models import Tenant

class Payment(models.Model):
    PAYMENT_MODE_CHOICES = [
        ('Cash', 'Cash'),
        ('UPI', 'UPI'),
        ('Bank Transfer', 'Bank Transfer'),
        ('Other', 'Other'),
    ]
    PAYMENT_TYPE_CHOICES = [
        ('Rent', 'Rent'),
        ('Deposit', 'Security Deposit'),
        ('Fine', 'Fine/Penalty'),
        ('Refund', 'Refund to Tenant'),
    ]

    tenant = models.ForeignKey(Tenant, on_delete=models.CASCADE, related_name='payments')
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    payment_mode = models.CharField(max_length=20, choices=PAYMENT_MODE_CHOICES, default='UPI')
    payment_type = models.CharField(max_length=20, choices=PAYMENT_TYPE_CHOICES, default='Rent')
    reference_id = models.CharField(max_length=100, blank=True, null=True, help_text="Transaction ref or bill no.")
    payment_date = models.DateField()
    notes = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        ordering = ['-payment_date', '-created_at']

    def __str__(self):
        return f"{self.tenant.tenant_name} - {self.amount} ({self.payment_type})"

class Expense(models.Model):
    CATEGORY_CHOICES = [
        ('Electricity', 'Electricity Bill'),
        ('Water', 'Water Bill'),
        ('Salary', 'Staff Salary'),
        ('Maintenance', 'Maintenance/Repairs'),
        ('Internet', 'Internet/WiFi'),
        ('Rent', 'Building Rent (if leased)'),
        ('Marketing', 'Marketing/Ads'),
        ('Other', 'Other'),
    ]

    pg = models.ForeignKey(PG, on_delete=models.CASCADE, related_name='expenses')
    category = models.CharField(max_length=50, choices=CATEGORY_CHOICES)
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    description = models.TextField(blank=True, null=True)
    expense_date = models.DateField()
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-expense_date', '-created_at']

    def __str__(self):
        return f"{self.category} - {self.amount} ({self.pg.name})"
