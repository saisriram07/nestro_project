"""
Tenants App - Views
CRUD ViewSet for Tenant management
"""
from django.db import models
from rest_framework import viewsets, status
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.decorators import action

from .models import Tenant
from .serializers import TenantSerializer, TenantCreateSerializer


class TenantViewSet(viewsets.ModelViewSet):
    """
    CRUD for Tenants.
    All querysets are scoped to the authenticated owner's PG properties.
    Supports filtering by:
      - ?bed_id= : tenants for a specific bed
      - ?is_active= : active/inactive tenants
      - ?search= : search by name or phone
    """
    permission_classes = [IsAuthenticated]

    def get_serializer_class(self):
        if self.action in ['create', 'update', 'partial_update']:
            return TenantCreateSerializer
        return TenantSerializer

    def get_queryset(self):
        """Return tenants belonging to the owner's PG properties."""
        queryset = Tenant.objects.filter(
            bed__room__floor__building__pg__owner=self.request.user
        ).select_related(
            'bed', 'bed__room', 'bed__room__floor',
            'bed__room__floor__building', 'bed__room__floor__building__pg'
        )

        # Filter by bed
        bed_id = self.request.query_params.get('bed_id')
        if bed_id:
            queryset = queryset.filter(bed_id=bed_id)

        # Filter by active status
        is_active = self.request.query_params.get('is_active')
        if is_active is not None:
            queryset = queryset.filter(is_active=is_active.lower() == 'true')

        # Search by name or phone
        search = self.request.query_params.get('search')
        if search:
            queryset = queryset.filter(
                models.Q(tenant_name__icontains=search) |
                models.Q(phone__icontains=search)
            )

        return queryset

    @action(detail=True, methods=['post'])
    def deactivate(self, request, pk=None):
        """
        POST /api/tenants/{id}/deactivate/
        Deactivate a tenant (checkout). Updates bed status to Available.
        """
        tenant = self.get_object()
        tenant.is_active = False
        tenant.save()
        return Response({
            'message': f'{tenant.tenant_name} has been checked out.',
            'tenant': TenantSerializer(tenant).data
        })
