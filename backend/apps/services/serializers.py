"""Serializer layanan madrasah."""

from rest_framework import serializers

from apps.services.models import Service


class ServiceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Service
        fields = ["id", "title", "slug", "description", "image", "order"]
        read_only_fields = fields
