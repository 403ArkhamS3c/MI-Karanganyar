"""View daftar tautan eksternal."""

from rest_framework import generics

from apps.links.models import Link
from apps.links.serializers import LinkSerializer


class LinkListView(generics.ListAPIView):
    """
    Daftar tautan eksternal aktif: GET /api/tautan/
    """

    serializer_class = LinkSerializer
    pagination_class = None

    def get_queryset(self):
        return Link.objects.filter(is_published=True)
