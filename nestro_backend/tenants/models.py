"""
Tenants App - Models
Tenant model linked to a bed with rent details
"""
from django.db import models
from pg_management.models import Bed


class Tenant(models.Model):
    """
    Tenant occupying a bed in a PG room.
    Tracks personal details, rent type, and deposit.
    """
    RENT_TYPE_CHOICES = [
        ('Daily', 'Daily'),
        ('Monthly', 'Monthly'),
    ]

    bed = models.ForeignKey(
        Bed,
        on_delete=models.CASCADE,
        related_name='tenants',
        help_text="Bed assigned to this tenant"
    )
    tenant_name = models.CharField(max_length=200, help_text="Full name of the tenant")
    phone = models.CharField(max_length=15, help_text="Contact phone number")
    aadhar_number = models.CharField(
        max_length=12,
        blank=True,
        null=True,
        help_text="Aadhar card number (12 digits)"
    )
    city = models.CharField(max_length=100, blank=True, help_text="Tenant's hometown/city")
    join_date = models.DateField(help_text="Date when tenant joined")
    rent_type = models.CharField(
        max_length=10,
        choices=RENT_TYPE_CHOICES,
        default='Monthly',
        help_text="Rent payment frequency"
    )
    rent_amount = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        help_text="Rent amount per period"
    )
    deposit = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        default=0,
        help_text="Security deposit amount"
    )
    is_active = models.BooleanField(
        default=True,
        db_index=True,
        help_text="Whether the tenant is currently active"
    )
    last_payment_date = models.DateField(
        null=True,
        blank=True,
        db_index=True,
        help_text="Date when rent was last marked as paid"
    )
    emergency_contact_phone = models.CharField(
        max_length=15, 
        blank=True, 
        null=True,
        help_text="Emergency contact number"
    )
    id_proof_type = models.CharField(
        max_length=50,
        blank=True,
        null=True,
        help_text="Type of ID proof (e.g. Aadhar, PAN)"
    )
    permanent_address = models.TextField(
        blank=True,
        null=True,
        help_text="Permanent address for legal records"
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'tenants'
        verbose_name = 'Tenant'
        verbose_name_plural = 'Tenants'
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.tenant_name} - Bed {self.bed.bed_number}"

    def save(self, *args, **kwargs):
        """Update bed status when tenant is assigned or removed."""
        super().save(*args, **kwargs)
        if self.is_active:
            self.bed.status = 'Occupied'
        else:
            # Check if any other active tenant on this bed
            active_tenants = Tenant.objects.filter(bed=self.bed, is_active=True).exclude(id=self.id)
            if not active_tenants.exists():
                self.bed.status = 'Available'
        self.bed.save()

    def delete(self, *args, **kwargs):
        """Update bed status when tenant is deleted."""
        bed = self.bed
        super().delete(*args, **kwargs)
        # Check if any other active tenant on this bed
        active_tenants = Tenant.objects.filter(bed=bed, is_active=True)
        if not active_tenants.exists():
            bed.status = 'Available'
            bed.save()
