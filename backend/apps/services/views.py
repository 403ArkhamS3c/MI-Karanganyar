"""View endpoint layanan madrasah."""

from rest_framework import viewsets

from apps.services.models import Service
from apps.services.serializers import ServiceSerializer


class ServicePublicViewSet(viewsets.ReadOnlyModelViewSet):
    """
    Daftar & detail layanan (hanya yang tayang).

    - GET /api/layanan/
    - GET /api/layanan/{slug}/
    """

    lookup_field = "slug"
    serializer_class = ServiceSerializer

    def get_queryset(self):
        return Service.objects.filter(is_published=True)
