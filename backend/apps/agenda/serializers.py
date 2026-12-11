"""Serializer agenda kegiatan."""

from rest_framework import serializers

from apps.agenda.models import Agenda


class AgendaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Agenda
        fields = ["id", "title", "description", "location", "start_time", "end_time"]
        read_only_fields = fields

    def validate(self, attrs):
        start = attrs.get("start_time") or (self.instance.start_time if self.instance else None)
        end = attrs.get("end_time") or (self.instance.end_time if self.instance else None)
        if start and end and end < start:
            raise serializers.ValidationError(
                {"end_time": "Waktu selesai tidak boleh lebih awal dari waktu mulai."}
            )
        return attrs
