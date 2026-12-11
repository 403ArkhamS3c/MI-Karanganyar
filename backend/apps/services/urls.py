"""URL endpoint layanan."""

from rest_framework.routers import SimpleRouter

from apps.services.views import ServicePublicViewSet

router = SimpleRouter()
router.register(r"layanan", ServicePublicViewSet, basename="layanan")

urlpatterns = router.urls
