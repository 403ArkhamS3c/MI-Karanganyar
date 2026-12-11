"""View endpoint profil madrasah."""

from rest_framework import generics
from rest_framework.exceptions import NotFound

from apps.profile.models import Profile
from apps.profile.serializers import ProfileSerializer


class ProfileDetailView(generics.RetrieveAPIView):
    """
    Mengambil profil madrasah (satu objek).

    GET /api/profil/
    """

    serializer_class = ProfileSerializer

    def get_object(self) -> Profile:
        profile = Profile.get_solo()
        if profile is None:
            raise NotFound("Profil madrasah belum tersedia. Jalankan `manage.py seed_data`.")
        return profile
