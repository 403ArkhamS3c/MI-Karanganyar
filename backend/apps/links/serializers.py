"""Serializer tautan eksternal."""

from rest_framework import serializers

from apps.links.models import Link


class LinkSerializer(serializers.ModelSerializer):
    class Meta:
        model = Link
        fields = ["id", "title", "url", "description", "order"]
        read_only_fields = fields
