"""View daftar pengurus."""

from rest_framework import generics

from apps.management.models import ManagementMember
from apps.management.serializers import ManagementMemberSerializer


class PengurusListView(generics.ListAPIView):
    """
    Daftar pengurus madrasah: GET /api/pengurus/

    Hanya pengurus yang berstatus tayang yang ditampilkan.
    """

    serializer_class = ManagementMemberSerializer
    pagination_class = None

    def get_queryset(self):
        return ManagementMember.objects.filter(is_published=True)
