"""URL pengelolaan berita (/api/kelola/berita/)."""

from rest_framework.routers import SimpleRouter

from apps.news.views import NewsManageViewSet

router = SimpleRouter()
router.register(r"berita", NewsManageViewSet, basename="kelola-berita")

urlpatterns = router.urls
