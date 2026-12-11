"""View pesan kontak (publik & pengelolaan)."""

from rest_framework import generics, mixins, viewsets
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.throttling import ScopedRateThrottle
from rest_framework_simplejwt.authentication import JWTAuthentication

from apps.management.permissions import IsContentEditor
from apps.messages.models import ContactMessage
from apps.messages.serializers import ContactMessageCreateSerializer, ContactMessageSerializer


class ContactMessageCreateView(generics.CreateAPIView):
    """
    Kirim pesan kontak: POST /api/pesan/

    Field wajib: ``name``, ``email``, ``subject``, ``body``.
    Dibatasi throttling agar tidak dimanfaatkan untuk spam.
    """

    serializer_class = ContactMessageCreateSerializer
    permission_classes = [AllowAny]
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = "pesan"


class ContactMessageViewSet(
    mixins.ListModelMixin,
    mixins.RetrieveModelMixin,
    mixins.UpdateModelMixin,
    viewsets.GenericViewSet,
):
    """
    Pengelolaan pesan masuk (memerlukan JWT + peran editor).

    - GET    /api/kelola/pesan/        -> daftar pesan masuk
    - GET    /api/kelola/pesan/{id}/   -> detail pesan
    - PATCH  /api/kelola/pesan/{id}/   -> menandai ``is_read``
    """

    permission_classes = [IsAuthenticated, IsContentEditor]
    authentication_classes = [JWTAuthentication]
    queryset = ContactMessage.objects.all()
    serializer_class = ContactMessageSerializer
