"""Endpoint autentikasi: login, refresh token, logout, dan info pengguna."""

from drf_spectacular.utils import extend_schema
from rest_framework import permissions, status
from rest_framework.response import Response
from rest_framework.throttling import ScopedRateThrottle
from rest_framework.views import APIView
from rest_framework_simplejwt.authentication import JWTAuthentication
from rest_framework_simplejwt.exceptions import TokenError
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

from apps.profile.serializers import (
    LogoutResponseSerializer,
    LogoutSerializer,
    MeSerializer,
)


class LoginView(TokenObtainPairView):
    """
    Login admin: POST /api/auth/token/

    Berhasil -> {"access": "...", "refresh": "..."}
    Gagal    -> 401
    """

    throttle_classes = [ScopedRateThrottle]
    throttle_scope = "auth"
    description = "Mendapatkan access & refresh token JWT dari username/password."


class RefreshView(TokenRefreshView):
    """Memperbarui access token: POST /api/auth/token/refresh/."""

    description = "Menukar refresh token dengan access token baru."


class LogoutView(APIView):
    """
    Logout: POST /api/auth/logout/

    Membatalkan (blacklist) refresh token sehingga tidak dapat dipakai lagi.
    Access token tetap berlaku sampai masa berlakunya habis; karena access
    token berumur pendek, risiko penyalahgunaannya kecil.
    """

    permission_classes = [permissions.IsAuthenticated]
    authentication_classes = [JWTAuthentication]

    @extend_schema(
        request=LogoutSerializer,
        responses={200: LogoutResponseSerializer, 400: LogoutResponseSerializer},
    )
    def post(self, request):
        refresh_token = request.data.get("refresh")
        if not refresh_token:
            return Response(
                {"refresh": ["Field ini wajib diisi."]},
                status=status.HTTP_400_BAD_REQUEST,
            )
        try:
            RefreshToken(refresh_token).blacklist()
        except TokenError:
            return Response(
                {"refresh": ["Token tidak valid atau sudah kedaluwarsa."]},
                status=status.HTTP_400_BAD_REQUEST,
            )
        return Response({"detail": "Berhasil logout. Refresh token sudah dibatalkan."})


class MeView(APIView):
    """Informasi pengguna yang sedang login: GET /api/auth/me/."""

    permission_classes = [permissions.IsAuthenticated]
    authentication_classes = [JWTAuthentication]

    @extend_schema(responses=MeSerializer)
    def get(self, request):
        user = request.user
        return Response(
            {
                "id": user.id,
                "username": user.username,
                "email": user.email,
                "first_name": user.first_name,
                "last_name": user.last_name,
                "is_staff": user.is_staff,
                "is_superuser": user.is_superuser,
                "groups": list(user.groups.values_list("name", flat=True)),
            }
        )
