"""Serializer pengurus madrasah."""

from rest_framework import serializers

from apps.management.models import ManagementMember


class ManagementMemberSerializer(serializers.ModelSerializer):
    class Meta:
        model = ManagementMember
        fields = ["id", "name", "position", "period", "photo", "order"]
        read_only_fields = fields
