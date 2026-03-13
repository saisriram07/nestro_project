from django.test import TestCase
from tenants.models import Tenant
from pg_management.models import PG, Building, Floor, Room, Bed
from django.contrib.auth import get_user_model
from datetime import date, timedelta
from tenants.serializers import TenantSerializer

User = get_user_model()

class TenantDueDateTest(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(username='testowner', password='password')
        self.pg = PG.objects.create(owner=self.user, name='Test PG', address='Test Address', city='Test City')
        self.building = Building.objects.create(pg=self.pg, building_name='B1', total_floors=2)
        self.floor = Floor.objects.create(building=self.building, floor_number=1)
        self.room = Room.objects.create(floor=self.floor, room_number='101')
        self.bed = Bed.objects.create(room=self.room, bed_number='1')

    def test_next_due_date_calculation(self):
        # Join date: Jan 5th
        join_date = date(2026, 1, 5)
        tenant = Tenant.objects.create(
            bed=self.bed,
            tenant_name='John Doe',
            phone='1234567890',
            join_date=join_date,
            rent_type='Monthly',
            rent_amount=1000
        )
        
        serializer = TenantSerializer(tenant)
        # First due date should be join date if no payment made
        self.assertEqual(serializer.data['next_due_date'], '2026-01-05')
        
        # After paying on Jan 5th, next due date should be Feb 5th
        tenant.last_payment_date = date(2026, 1, 5)
        tenant.save()
        
        serializer = TenantSerializer(tenant)
        self.assertEqual(serializer.data['next_due_date'], '2026-02-05')

        # After paying on Feb 5th, next due date should be Mar 5th
        tenant.last_payment_date = date(2026, 2, 5)
        tenant.save()
        
        serializer = TenantSerializer(tenant)
        self.assertEqual(serializer.data['next_due_date'], '2026-03-05')
