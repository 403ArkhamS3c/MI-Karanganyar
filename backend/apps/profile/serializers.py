"""Serializer profil madrasah."""

from rest_framework import serializers

from apps.profile.models import Profile


class ProfileSerializer(serializers.ModelSerializer):
    mission = serializers.ListField(
        child=serializers.CharField(allow_blank=False),
        required=False,
        allow_empty=True,
        help_text="Daftar butir misi.",
    )

    class Meta:
        model = Profile
        fields = [
            "id",
            "name",
            "tagline",
            "description",
            "address",
            "phone",
            "email",
            "website",
            "founded_date",
            "accreditation",
            "headmaster",
            "student_count",
            "teacher_count",
            "vision",
            "mission",
            "logo",
            "updated_at",
        ]
        read_only_fields = fields


# ---------------------------------------------------------------------------
# Serializer autentikasi (untuk dokumentasi Swagger)
# ---------------------------------------------------------------------------


class LogoutSerializer(serializers.Serializer):
    """Request body logout."""

    refresh = serializers.CharField(
        help_text="Refresh token yang akan dibatalkan (blacklist)."
    )


class LogoutResponseSerializer(serializers.Serializer):
    """Response logout."""

    detail = serializers.CharField()


class MeSerializer(serializers.Serializer):
    """Response informasi pengguna yang sedang login."""

    id = serializers.IntegerField()
    username = serializers.CharField()
    email = serializers.EmailField(allow_blank=True)
    first_name = serializers.CharField(allow_blank=True)
    last_name = serializers.CharField(allow_blank=True)
    is_staff = serializers.BooleanField()
    is_superuser = serializers.BooleanField()
    groups = serializers.ListField(child=serializers.CharField(), help_text="Nama grup peran pengguna.")
