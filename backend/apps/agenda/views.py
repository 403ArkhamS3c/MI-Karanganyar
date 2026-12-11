"""View daftar agenda."""

from datetime import date

from rest_framework import generics, status
from rest_framework.response import Response

from apps.agenda.models import Agenda
from apps.agenda.serializers import AgendaSerializer


class AgendaListView(generics.ListAPIView):
    """
    Daftar agenda madrasah: GET /api/agenda/

    Parameter query:
    - ``tanggal=YYYY-MM-DD`` -> hanya agenda yang jatuh pada tanggal tersebut
      (berdasarkan waktu mulai).
    """

    serializer_class = AgendaSerializer

    def get_queryset(self):
        queryset = Agenda.objects.filter(is_published=True)
        tanggal = self.request.query_params.get("tanggal")
        if tanggal:
            try:
                parsed = date.fromisoformat(tanggal)
            except ValueError:
                return queryset.none()  # format salah -> ditangani validasi di list()
            queryset = queryset.filter(start_time__date=parsed)
        return queryset

    def list(self, request, *args, **kwargs):
        tanggal = request.query_params.get("tanggal")
        if tanggal:
            try:
                date.fromisoformat(tanggal)
            except ValueError:
                return Response(
                    {"tanggal": ["Format tanggal harus YYYY-MM-DD, contoh 2026-12-20."]},
                    status=status.HTTP_400_BAD_REQUEST,
                )
        return super().list(request, *args, **kwargs)
