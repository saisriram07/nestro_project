"""
PG Management App - Views
CRUD ViewSets for PG, Building, Floor, Room, Bed
All querysets are scoped to the authenticated owner.
"""
from rest_framework import viewsets, status
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from .models import PG, Building, Floor, Room, Bed
from .serializers import (
    PGSerializer, PGListSerializer,
    BuildingSerializer, BuildingListSerializer,
    FloorSerializer, RoomSerializer, BedSerializer
)


class PGViewSet(viewsets.ModelViewSet):
    """
    CRUD for PG properties.
    GET /api/pg/ - List owner's PGs
    POST /api/pg/ - Create new PG
    GET /api/pg/{id}/ - PG detail with buildings
    PUT /api/pg/{id}/ - Update PG
    DELETE /api/pg/{id}/ - Delete PG
    """
    permission_classes = [IsAuthenticated]

    def get_serializer_class(self):
        if self.action == 'list':
            return PGListSerializer
        return PGSerializer

    def get_queryset(self):
        """Return only PGs owned by the authenticated user."""
        return PG.objects.filter(owner=self.request.user)

    def perform_create(self, serializer):
        """Auto-assign the owner to the PG."""
        serializer.save(owner=self.request.user)


class BuildingViewSet(viewsets.ModelViewSet):
    """
    CRUD for Buildings.
    Supports filtering by PG via ?pg_id= query param.
    """
    permission_classes = [IsAuthenticated]

    def get_serializer_class(self):
        if self.action == 'list':
            return BuildingListSerializer
        return BuildingSerializer

    def get_queryset(self):
        """Return buildings belonging to the owner's PGs. Filter by pg_id if provided."""
        queryset = Building.objects.filter(pg__owner=self.request.user)
        pg_id = self.request.query_params.get('pg_id')
        if pg_id:
            queryset = queryset.filter(pg_id=pg_id)
        return queryset


class FloorViewSet(viewsets.ModelViewSet):
    """
    CRUD for Floors.
    Supports filtering by building via ?building_id= query param.
    """
    permission_classes = [IsAuthenticated]
    serializer_class = FloorSerializer

    def get_queryset(self):
        """Return floors belonging to the owner's buildings."""
        queryset = Floor.objects.filter(building__pg__owner=self.request.user)
        building_id = self.request.query_params.get('building_id')
        if building_id:
            queryset = queryset.filter(building_id=building_id)
        return queryset


class RoomViewSet(viewsets.ModelViewSet):
    """
    CRUD for Rooms.
    Supports filtering by floor via ?floor_id= query param.
    Auto-creates beds based on room_type when a room is created.
    """
    permission_classes = [IsAuthenticated]
    serializer_class = RoomSerializer

    def get_queryset(self):
        """Return rooms belonging to the owner's floors."""
        queryset = Room.objects.filter(floor__building__pg__owner=self.request.user)
        floor_id = self.request.query_params.get('floor_id')
        if floor_id:
            queryset = queryset.filter(floor_id=floor_id)
        return queryset

    def perform_create(self, serializer):
        """Auto-create beds based on room type."""
        room = serializer.save()
        # Determine number of beds from room type
        bed_count_map = {
            'Single': 1,
            'Double': 2,
            'Triple': 3,
            'Four Sharing': 4,
            'Five Sharing': 5,
        }
        num_beds = bed_count_map.get(room.room_type, 1)
        beds = [
            Bed(room=room, bed_number=str(i + 1))
            for i in range(num_beds)
        ]
        Bed.objects.bulk_create(beds)


class BedViewSet(viewsets.ModelViewSet):
    """
    CRUD for Beds.
    Supports filtering by room via ?room_id= query param.
    """
    permission_classes = [IsAuthenticated]
    serializer_class = BedSerializer

    def get_queryset(self):
        """Return beds belonging to the owner's rooms."""
        queryset = Bed.objects.filter(room__floor__building__pg__owner=self.request.user)
        room_id = self.request.query_params.get('room_id')
        if room_id:
            queryset = queryset.filter(room_id=room_id)
        return queryset
