"""URL pengelolaan pesan kontak (/api/kelola/pesan/)."""

from rest_framework.routers import SimpleRouter

from apps.messages.views import ContactMessageViewSet

router = SimpleRouter()
router.register(r"pesan", ContactMessageViewSet, basename="kelola-pesan")

urlpatterns = router.urls
