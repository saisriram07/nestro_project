"""
PG Management App - URL Configuration
Router-based URLs for PG, Building, Floor, Room, Bed ViewSets
"""
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()
router.register(r'pg', views.PGViewSet, basename='pg')
router.register(r'buildings', views.BuildingViewSet, basename='building')
router.register(r'floors', views.FloorViewSet, basename='floor')
router.register(r'rooms', views.RoomViewSet, basename='room')
router.register(r'beds', views.BedViewSet, basename='bed')

urlpatterns = [
    path('', include(router.urls)),
]
