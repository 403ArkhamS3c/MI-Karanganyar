"""URL routing utama backend MI Muhammadiyah Karanganyar."""

from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import include, path
from drf_spectacular.views import SpectacularAPIView, SpectacularSwaggerView

# Mengimpor modul ini mendaftarkan ekstensi autentikasi JWT pada drf-spectacular.
from config.schema import JWTAuthenticationScheme  # noqa: F401
from config.health import health_check
from apps.profile.auth import LoginView, LogoutView, MeView, RefreshView

admin.site.site_header = "Admin MI Muhammadiyah Karanganyar"
admin.site.site_title = "MI Muhammadiyah Karanganyar"
admin.site.index_title = "Administrasi situs"

urlpatterns = [
    path("health/", health_check, name="health"),
    path("admin/", admin.site.urls),
    # Dokumentasi API (OpenAPI + Swagger UI)
    path("api/schema/", SpectacularAPIView.as_view(), name="schema"),
    path("api/docs/", SpectacularSwaggerView.as_view(url_name="schema"), name="swagger-ui"),
    # Autentikasi
    path("api/auth/token/", LoginView.as_view(), name="token_obtain_pair"),
    path("api/auth/token/refresh/", RefreshView.as_view(), name="token_refresh"),
    path("api/auth/logout/", LogoutView.as_view(), name="token_logout"),
    path("api/auth/me/", MeView.as_view(), name="auth_me"),
    # Endpoint publik
    path("api/profil/", include("apps.profile.urls")),
    path("api/pengurus/", include("apps.management.urls")),
    path("api/", include("apps.services.urls")),
    path("api/", include("apps.news.urls")),
    path("api/agenda/", include("apps.agenda.urls")),
    path("api/", include("apps.messages.urls")),
    path("api/tautan/", include("apps.links.urls")),
    # Endpoint pengelolaan (memerlukan JWT + permission editor)
    path("api/kelola/", include("apps.news.urls_manage")),
    path("api/kelola/", include("apps.messages.urls_manage")),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)