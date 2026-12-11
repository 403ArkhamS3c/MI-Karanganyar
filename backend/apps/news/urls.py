"""URL berita publik."""

from rest_framework.routers import SimpleRouter

from apps.news.views import NewsPublicViewSet

router = SimpleRouter()
router.register(r"berita", NewsPublicViewSet, basename="berita")

urlpatterns = router.urls
