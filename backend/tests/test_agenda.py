"""Pengujian filter agenda berdasarkan tanggal."""

from datetime import datetime

from django.utils import timezone
from rest_framework import status

from apps.agenda.models import Agenda
from tests.base import BaseAPITestCase


def make_agenda(title: str, start: datetime, **kwargs) -> Agenda:
    end = kwargs.pop("end", start.replace(hour=15, minute=0))
    return Agenda.objects.create(
        title=title,
        start_time=timezone.make_aware(start, timezone.get_current_timezone()),
        end_time=timezone.make_aware(end, timezone.get_current_timezone()),
        **kwargs,
    )


class AgendaFilterTests(BaseAPITestCase):
    def test_daftar_agenda_tampil_urut_waktu(self):
        make_agenda("Kegiatan Pertama", datetime(2026, 12, 14, 7, 30))
        response = self.client.get("/api/agenda/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data["results"]), 1)

    def test_filter_tanggal_hanya_mengembalikan_agenda_pada_tanggal_itu(self):
        make_agenda("Pas Hari Pertama", datetime(2026, 12, 14, 7, 30))
        make_agenda("Lain Tanggal", datetime(2026, 12, 21, 8, 0))
        make_agenda("Agenda Tak Tayang", datetime(2026, 12, 14, 9, 0), is_published=False)

        response = self.client.get("/api/agenda/", {"tanggal": "2026-12-14"})
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        titles = [item["title"] for item in response.data["results"]]
        self.assertEqual(titles, ["Pas Hari Pertama"])
        self.assertNotIn("Lain Tanggal", titles)
        self.assertNotIn("Agenda Tak Tayang", titles)

    def test_format_tanggal_salah_mendapat_400(self):
        response = self.client.get("/api/agenda/", {"tanggal": "14-12-2026"})
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn("tanggal", response.data)
