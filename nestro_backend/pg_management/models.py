"""
PG Management App - Models
Models for PG, Building, Floor, Room, and Bed entities
"""
from django.db import models
from django.conf import settings


class PG(models.Model):
    """
    PG/Hostel Property.
    One owner can manage multiple PG properties.
    """
    owner = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='pgs',
        help_text="Owner of this PG property"
    )
    name = models.CharField(max_length=200, help_text="PG property name")
    address = models.TextField(help_text="Full address")
    city = models.CharField(max_length=100, help_text="City")
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'pgs'
        verbose_name = 'PG Property'
        verbose_name_plural = 'PG Properties'
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.name} - {self.city}"


class Building(models.Model):
    """
    Building within a PG property.
    Each PG can contain multiple buildings.
    """
    pg = models.ForeignKey(
        PG,
        on_delete=models.CASCADE,
        related_name='buildings',
        help_text="Parent PG property"
    )
    building_name = models.CharField(max_length=200, help_text="Building name")
    total_floors = models.PositiveIntegerField(help_text="Total number of floors")
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'buildings'
        verbose_name = 'Building'
        verbose_name_plural = 'Buildings'
        ordering = ['building_name']

    def __str__(self):
        return f"{self.building_name} ({self.pg.name})"


class Floor(models.Model):
    """
    Floor within a building.
    Each building has multiple floors.
    """
    building = models.ForeignKey(
        Building,
        on_delete=models.CASCADE,
        related_name='floors',
        help_text="Parent building"
    )
    floor_number = models.PositiveIntegerField(help_text="Floor number (0 for ground floor)")
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'floors'
        verbose_name = 'Floor'
        verbose_name_plural = 'Floors'
        ordering = ['floor_number']
        unique_together = ['building', 'floor_number']

    def __str__(self):
        return f"Floor {self.floor_number} - {self.building.building_name}"


class Room(models.Model):
    """
    Room on a floor.
    Each floor has multiple rooms with type and AC configuration.
    """
    ROOM_TYPE_CHOICES = [
        ('Single', 'Single'),
        ('Double', 'Double'),
        ('Triple', 'Triple'),
        ('Four Sharing', 'Four Sharing'),
        ('Five Sharing', 'Five Sharing'),
    ]
    AC_TYPE_CHOICES = [
        ('AC', 'AC'),
        ('Non AC', 'Non AC'),
    ]

    floor = models.ForeignKey(
        Floor,
        on_delete=models.CASCADE,
        related_name='rooms',
        help_text="Parent floor"
    )
    room_number = models.CharField(max_length=20, help_text="Room number/name")
    room_type = models.CharField(
        max_length=20,
        choices=ROOM_TYPE_CHOICES,
        default='Single',
        help_text="Room sharing type"
    )
    ac_type = models.CharField(
        max_length=10,
        choices=AC_TYPE_CHOICES,
        default='Non AC',
        help_text="AC or Non-AC"
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'rooms'
        verbose_name = 'Room'
        verbose_name_plural = 'Rooms'
        ordering = ['room_number']

    def __str__(self):
        return f"Room {self.room_number} ({self.room_type}, {self.ac_type})"


class Bed(models.Model):
    """
    Bed within a room.
    Each room has multiple beds. Bed status is computed from tenant assignment.
    """
    STATUS_CHOICES = [
        ('Available', 'Available'),
        ('Occupied', 'Occupied'),
    ]

    room = models.ForeignKey(
        Room,
        on_delete=models.CASCADE,
        related_name='beds',
        help_text="Parent room"
    )
    bed_number = models.CharField(max_length=10, help_text="Bed number/label")
    status = models.CharField(
        max_length=10,
        choices=STATUS_CHOICES,
        default='Available',
        db_index=True,
        help_text="Current bed status"
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'beds'
        verbose_name = 'Bed'
        verbose_name_plural = 'Beds'
        ordering = ['bed_number']

    def __str__(self):
        return f"Bed {self.bed_number} - Room {self.room.room_number} ({self.status})"
