"""Model agenda/kegiatan madrasah."""

from django.core.exceptions import ValidationError
from django.db import models


class Agenda(models.Model):
    """Kegiatan atau jadwal madrasah."""

    title = models.CharField("Judul", max_length=200)
    description = models.TextField("Deskripsi", blank=True)
    location = models.CharField("Lokasi", max_length=200, blank=True)
    start_time = models.DateTimeField("Waktu mulai")
    end_time = models.DateTimeField("Waktu selesai")
    is_published = models.BooleanField("Tayang", default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Agenda"
        verbose_name_plural = "Agenda"
        ordering = ["start_time"]

    def __str__(self) -> str:
        return self.title

    def clean(self):
        if self.start_time and self.end_time and self.end_time < self.start_time:
            raise ValidationError({"end_time": "Waktu selesai tidak boleh lebih awal dari waktu mulai."})
