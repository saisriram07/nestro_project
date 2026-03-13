"""
Dashboard App - Views
Aggregate analytics for the PG owner's dashboard
"""
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.db.models import Sum, Count, Q
from django.utils import timezone
from datetime import timedelta

from pg_management.models import PG, Building, Floor, Room, Bed
from tenants.models import Tenant
from finance.models import Payment, Expense

class DashboardView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        try:
            user = request.user
            today = timezone.now().date()

            # ---- Counts ----
            total_pgs = PG.objects.filter(owner=user).count()
            total_buildings = Building.objects.filter(pg__owner=user).count()
            total_rooms = Room.objects.filter(floor__building__pg__owner=user).count()
            total_beds = Bed.objects.filter(room__floor__building__pg__owner=user).count()
            occupied_beds = Bed.objects.filter(
                room__floor__building__pg__owner=user,
                status='Occupied'
            ).count()
            available_beds = total_beds - occupied_beds

            # ---- Active Tenants ----
            active_tenants = Tenant.objects.filter(
                bed__room__floor__building__pg__owner=user,
                is_active=True
            ).count()

            # ---- Real Financials (Cash Flow & Net Profit) ----
            first_day_of_month = today.replace(day=1)
            
            # 1. Total & Monthly Revenue (Real Payments)
            finance_data = Payment.objects.filter(
                tenant__bed__room__floor__building__pg__owner=user
            ).aggregate(
                monthly_rev=Sum('amount', filter=Q(payment_date__gte=first_day_of_month, payment_type='Rent')),
                total_rev=Sum('amount')
            )
            monthly_revenue = finance_data['monthly_rev'] or 0
            total_revenue = finance_data['total_rev'] or 0

            # 2. Total Expenses
            total_expenses = Expense.objects.filter(
                pg__owner=user
            ).aggregate(total=Sum('amount'))['total'] or 0

            # 3. Net Profit
            net_profit = total_revenue - total_expenses

            # ---- Rent Status (Operational) ----
            status_data = Tenant.objects.filter(
                bed__room__floor__building__pg__owner=user,
                is_active=True
            ).aggregate(
                paid=Count('id', filter=Q(last_payment_date__gte=first_day_of_month)),
                pending=Count('id', filter=Q(last_payment_date__lt=first_day_of_month) | Q(last_payment_date__isnull=True)),
                p_amount=Sum('rent_amount', filter=Q(last_payment_date__lt=first_day_of_month) | Q(last_payment_date__isnull=True))
            )

            paid_count = status_data['paid']
            pending_count = status_data['pending']
            pending_amount = status_data['p_amount'] or 0

            return Response({
                'total_pgs': total_pgs,
                'total_buildings': total_buildings,
                'total_rooms': total_rooms,
                'total_beds': total_beds,
                'occupied_beds': occupied_beds,
                'available_beds': available_beds,
                'active_tenants': active_tenants,
                'monthly_revenue': str(monthly_revenue),
                'total_revenue': str(total_revenue),
                'total_expenses': str(total_expenses),
                'net_profit': str(net_profit),
                'pending_rent': str(pending_amount),
                'rent_status': {
                    'paid': paid_count,
                    'pending': pending_count,
                    'overdue': 0,
                },
                'recent_payments': [],
            })
        except Exception as e:
            import traceback
            return Response({"detail": f"Server Error: {str(e)}", "trace": traceback.format_exc()}, status=500)
