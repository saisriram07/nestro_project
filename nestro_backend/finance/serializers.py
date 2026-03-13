from rest_framework import serializers
from .models import Payment, Expense
from tenants.models import Tenant
from pg_management.models import PG

class PaymentSerializer(serializers.ModelSerializer):
    tenant_name = serializers.ReadOnlyField(source='tenant.tenant_name')
    room_number = serializers.ReadOnlyField(source='tenant.bed.room.room_number')

    class Meta:
        model = Payment
        fields = [
            'id', 'tenant', 'tenant_name', 'room_number', 'amount', 
            'payment_mode', 'payment_type', 'reference_id', 
            'payment_date', 'notes', 'created_at'
        ]
        read_only_fields = ['id', 'created_at']

class ExpenseSerializer(serializers.ModelSerializer):
    pg_name = serializers.ReadOnlyField(source='pg.name')

    class Meta:
        model = Expense
        fields = [
            'id', 'pg', 'pg_name', 'category', 'amount', 
            'description', 'expense_date', 'created_at'
        ]
        read_only_fields = ['id', 'created_at']
