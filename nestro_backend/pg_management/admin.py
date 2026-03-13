from django.contrib import admin
from .models import PG, Building, Floor, Room, Bed


@admin.register(PG)
class PGAdmin(admin.ModelAdmin):
    list_display = ['name', 'city', 'owner', 'created_at']
    search_fields = ['name', 'city']
    list_filter = ['city']


@admin.register(Building)
class BuildingAdmin(admin.ModelAdmin):
    list_display = ['building_name', 'pg', 'total_floors', 'created_at']
    search_fields = ['building_name']


@admin.register(Floor)
class FloorAdmin(admin.ModelAdmin):
    list_display = ['floor_number', 'building']
    list_filter = ['building']


@admin.register(Room)
class RoomAdmin(admin.ModelAdmin):
    list_display = ['room_number', 'room_type', 'ac_type', 'floor']
    list_filter = ['room_type', 'ac_type']
    search_fields = ['room_number']


@admin.register(Bed)
class BedAdmin(admin.ModelAdmin):
    list_display = ['bed_number', 'room', 'status']
    list_filter = ['status']
