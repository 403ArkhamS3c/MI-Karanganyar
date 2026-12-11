"""Ekstensi skema OpenAPI untuk autentikasi JWT (drf-spectacular)."""

from drf_spectacular.extensions import OpenApiAuthenticationExtension


class JWTAuthenticationScheme(OpenApiAuthenticationExtension):
    """
    Menampilkan skema ``Bearer`` pada endpoint yang memakai
    ``rest_framework_simplejwt.authentication.JWTAuthentication``.
    """

    target_class = "rest_framework_simplejwt.authentication.JWTAuthentication"
    name = "jwtAuth"
    priority = 1

    def get_security_definition(self, auto_schema):
        return {
            "type": "apiKey",
            "in": "header",
            "name": "Authorization",
            "description": (
                "Masukkan access token hasil login: `Bearer <access_token>`. "
                "Access token berumur pendek; perbarui melalui "
                "`POST /api/auth/token/refresh/`."
            ),
        }
