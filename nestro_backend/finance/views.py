from rest_framework import viewsets, status
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from .models import Payment, Expense
from .serializers import PaymentSerializer, ExpenseSerializer
from pg_management.models import PG, Bed
from tenants.models import Tenant

class PaymentViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAuthenticated]
    serializer_class = PaymentSerializer

    def get_queryset(self):
        # Owners only see payments for their own tenants
        return Payment.objects.filter(
            tenant__bed__room__floor__building__pg__owner=self.request.user
        ).select_related('tenant', 'tenant__bed__room')

    def perform_create(self, serializer):
        # Auto-update tenant last_payment_date if it's a Rent payment
        payment = serializer.save()
        if payment.payment_type == 'Rent':
            tenant = payment.tenant
            if not tenant.last_payment_date or payment.payment_date > tenant.last_payment_date:
                tenant.last_payment_date = payment.payment_date
                tenant.save()

class ExpenseViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAuthenticated]
    serializer_class = ExpenseSerializer

    def get_queryset(self):
        # Owners only see expenses for their own PGs
        return Expense.objects.filter(pg__owner=self.request.user).select_related('pg')
