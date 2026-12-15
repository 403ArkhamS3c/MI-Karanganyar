"""URL berita publik."""

from django.urls import path
from rest_framework.routers import SimpleRouter

from apps.news.views import CategoryListView, NewsPublicViewSet

router = SimpleRouter()
router.register(r"berita", NewsPublicViewSet, basename="berita")

urlpatterns = [
    path("kategori/", CategoryListView.as_view(), name="kategori-list"),
    *router.urls,
]
