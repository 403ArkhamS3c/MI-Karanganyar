"""Serializer pesan kontak."""

from rest_framework import serializers

from apps.messages.models import ContactMessage


class ContactMessageCreateSerializer(serializers.ModelSerializer):
    """Serializer untuk pengunjung: POST /api/pesan/."""

    class Meta:
        model = ContactMessage
        fields = ["id", "name", "email", "subject", "body", "created_at"]
        read_only_fields = ["id", "created_at"]

    def validate_name(self, value):
        value = (value or "").strip()
        if not value:
            raise serializers.ValidationError("Nama tidak boleh kosong.")
        return value

    def validate_subject(self, value):
        value = (value or "").strip()
        if not value:
            raise serializers.ValidationError("Subjek tidak boleh kosong.")
        return value

    def validate_body(self, value):
        value = (value or "").strip()
        if not value:
            raise serializers.ValidationError("Isi pesan tidak boleh kosong.")
        if len(value) > 2000:
            raise serializers.ValidationError("Isi pesan maksimal 2000 karakter.")
        return value


class ContactMessageSerializer(serializers.ModelSerializer):
    """Serializer untuk pengelolaan: /api/kelola/pesan/."""

    class Meta:
        model = ContactMessage
        fields = [
            "id",
            "name",
            "email",
            "subject",
            "body",
            "is_read",
            "created_at",
            "updated_at",
        ]
        read_only_fields = ["id", "name", "email", "subject", "body", "created_at", "updated_at"]
