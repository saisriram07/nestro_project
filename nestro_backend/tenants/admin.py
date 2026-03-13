from django.contrib import admin
from .models import Tenant


@admin.register(Tenant)
class TenantAdmin(admin.ModelAdmin):
    list_display = ['tenant_name', 'phone', 'bed', 'rent_type', 'rent_amount', 'is_active', 'join_date']
    list_filter = ['is_active', 'rent_type']
    search_fields = ['tenant_name', 'phone', 'aadhar_number']
