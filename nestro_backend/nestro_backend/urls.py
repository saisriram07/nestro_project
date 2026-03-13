"""
Nestro Backend - Root URL Configuration
"""
from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('users.urls')),
    path('api/', include('pg_management.urls')),
    path('api/', include('tenants.urls')),
    path('api/', include('dashboard.urls')),
    path('api/', include('finance.urls')),
]
