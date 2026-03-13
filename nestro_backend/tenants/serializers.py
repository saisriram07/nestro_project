"""
Tenants App - Serializers
Serializers for Tenant CRUD with computed next_due_date
"""
from rest_framework import serializers
from datetime import timedelta
from django.utils import timezone
from .models import Tenant


class TenantSerializer(serializers.ModelSerializer):
    """Serializer for Tenant model with computed payment status fields."""
    room_number = serializers.SerializerMethodField()
    floor_number = serializers.SerializerMethodField()
    bed_number = serializers.SerializerMethodField()
    building_name = serializers.SerializerMethodField()
    pg_name = serializers.SerializerMethodField()
    next_due_date = serializers.SerializerMethodField()
    payment_status = serializers.SerializerMethodField()

    class Meta:
        model = Tenant
        fields = [
            'id', 'bed', 'tenant_name', 'phone', 'aadhar_number',
            'city', 'join_date', 'rent_type', 'rent_amount', 'deposit',
            'is_active', 'room_number', 'floor_number', 'bed_number', 
            'building_name', 'pg_name', 'next_due_date', 'payment_status', 
            'last_payment_date', 'emergency_contact_phone', 'id_proof_type',
            'permanent_address', 'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']

    def get_room_number(self, obj):
        return obj.bed.room.room_number

    def get_floor_number(self, obj):
        return obj.bed.room.floor.floor_number

    def get_bed_number(self, obj):
        return obj.bed.bed_number

    def get_building_name(self, obj):
        return obj.bed.room.floor.building.building_name

    def get_pg_name(self, obj):
        return obj.bed.room.floor.building.pg.name

    def get_next_due_date(self, obj):
        """
        Calculate the exact next date rent is due, based on join_date and last_payment_date.
        """
        if not obj.is_active:
            return None

        today = timezone.now().date()
        base_date = obj.last_payment_date if obj.last_payment_date else obj.join_date

        if obj.rent_type == 'Daily':
            return (base_date + timedelta(days=1)).isoformat()

        # Monthly
        join = obj.join_date
        last_paid = obj.last_payment_date

        if not last_paid:
            return join.isoformat()

        import calendar
        from datetime import date
        
        month = last_paid.month
        year = last_paid.year
        
        # Check this month's anniversary
        max_day = calendar.monthrange(year, month)[1]
        due_day = min(join.day, max_day)
        candidate = date(year, month, due_day)
        
        if candidate <= last_paid:
            # Shift to next month
            if month == 12:
                month = 1
                year += 1
            else:
                month += 1
            max_day = calendar.monthrange(year, month)[1]
            due_day = min(join.day, max_day)
            candidate = date(year, month, due_day)
            
        return candidate.isoformat()

    def get_payment_status(self, obj):
        """
        Determine payment status: Paid, Pending, or Overdue.
        """
        if not obj.is_active:
            return 'Inactive'

        next_due_iso = self.get_next_due_date(obj)
        if next_due_iso:
            from datetime import date
            today = timezone.now().date()
            next_due_date = date.fromisoformat(next_due_iso)
            
            if today >= next_due_date:
                return 'Pending'
            else:
                return 'Paid'

        return 'Pending'


class TenantCreateSerializer(serializers.ModelSerializer):
    """Simplified serializer for creating tenants."""
    class Meta:
        model = Tenant
        fields = [
            'id', 'bed', 'tenant_name', 'phone', 'aadhar_number',
            'city', 'join_date', 'rent_type', 'rent_amount', 'deposit',
            'is_active', 'last_payment_date'
        ]
        read_only_fields = ['id']
