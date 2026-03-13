"""
PG Management App - Serializers
Serializers for PG, Building, Floor, Room, and Bed with nested data
"""
from rest_framework import serializers
from .models import PG, Building, Floor, Room, Bed


class BedSerializer(serializers.ModelSerializer):
    """Serializer for Bed model."""
    tenant_name = serializers.SerializerMethodField()
    tenant_phone = serializers.SerializerMethodField()

    class Meta:
        model = Bed
        fields = ['id', 'room', 'bed_number', 'status', 'tenant_name', 'tenant_phone', 'created_at', 'updated_at']
        read_only_fields = ['id', 'status', 'created_at', 'updated_at']

    def get_tenant_name(self, obj):
        """Get the active tenant name for this bed."""
        tenant = obj.tenants.filter(is_active=True).first()
        return tenant.tenant_name if tenant else None

    def get_tenant_phone(self, obj):
        """Get the active tenant phone for this bed."""
        tenant = obj.tenants.filter(is_active=True).first()
        return tenant.phone if tenant else None


class RoomSerializer(serializers.ModelSerializer):
    """Serializer for Room model with nested bed data."""
    beds = BedSerializer(many=True, read_only=True)
    total_beds = serializers.SerializerMethodField()
    available_beds = serializers.SerializerMethodField()
    occupied_beds = serializers.SerializerMethodField()

    class Meta:
        model = Room
        fields = [
            'id', 'floor', 'room_number', 'room_type', 'ac_type',
            'beds', 'total_beds', 'available_beds', 'occupied_beds',
            'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']

    def get_total_beds(self, obj):
        return obj.beds.count()

    def get_available_beds(self, obj):
        return obj.beds.filter(status='Available').count()

    def get_occupied_beds(self, obj):
        return obj.beds.filter(status='Occupied').count()


class FloorSerializer(serializers.ModelSerializer):
    """Serializer for Floor model with nested room data."""
    rooms = RoomSerializer(many=True, read_only=True)
    total_rooms = serializers.SerializerMethodField()

    class Meta:
        model = Floor
        fields = ['id', 'building', 'floor_number', 'rooms', 'total_rooms', 'created_at']
        read_only_fields = ['id', 'created_at']

    def get_total_rooms(self, obj):
        return obj.rooms.count()


class BuildingSerializer(serializers.ModelSerializer):
    """Serializer for Building model with nested floor data."""
    floors = FloorSerializer(many=True, read_only=True)
    total_rooms = serializers.SerializerMethodField()

    class Meta:
        model = Building
        fields = [
            'id', 'pg', 'building_name', 'total_floors',
            'floors', 'total_rooms', 'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']

    def get_total_rooms(self, obj):
        return Room.objects.filter(floor__building=obj).count()


class BuildingListSerializer(serializers.ModelSerializer):
    """Lighter serializer for Building list views (without nested data)."""
    total_rooms = serializers.SerializerMethodField()
    total_beds = serializers.SerializerMethodField()

    class Meta:
        model = Building
        fields = [
            'id', 'pg', 'building_name', 'total_floors',
            'total_rooms', 'total_beds', 'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']

    def get_total_rooms(self, obj):
        return Room.objects.filter(floor__building=obj).count()

    def get_total_beds(self, obj):
        return Bed.objects.filter(room__floor__building=obj).count()


class PGSerializer(serializers.ModelSerializer):
    """Serializer for PG model with nested building data."""
    buildings = BuildingListSerializer(many=True, read_only=True)
    total_buildings = serializers.SerializerMethodField()
    total_rooms = serializers.SerializerMethodField()
    total_beds = serializers.SerializerMethodField()

    class Meta:
        model = PG
        fields = [
            'id', 'name', 'address', 'city',
            'buildings', 'total_buildings', 'total_rooms', 'total_beds',
            'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'owner', 'created_at', 'updated_at']

    def get_total_buildings(self, obj):
        return obj.buildings.count()

    def get_total_rooms(self, obj):
        return Room.objects.filter(floor__building__pg=obj).count()

    def get_total_beds(self, obj):
        return Bed.objects.filter(room__floor__building__pg=obj).count()


class PGListSerializer(serializers.ModelSerializer):
    """Lighter serializer for PG list views."""
    total_buildings = serializers.SerializerMethodField()

    class Meta:
        model = PG
        fields = ['id', 'name', 'address', 'city', 'total_buildings', 'created_at']
        read_only_fields = ['id', 'owner', 'created_at']

    def get_total_buildings(self, obj):
        return obj.buildings.count()
