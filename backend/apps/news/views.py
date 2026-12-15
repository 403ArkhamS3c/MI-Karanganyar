"""View endpoint berita (publik & pengelolaan)."""

from rest_framework import mixins, viewsets
from rest_framework.filters import SearchFilter
from rest_framework.generics import ListAPIView
from rest_framework.permissions import IsAuthenticated
from rest_framework_simplejwt.authentication import JWTAuthentication

from apps.management.permissions import IsContentEditor
from apps.news.models import Category, News
from apps.news.serializers import (
    CategorySerializer,
    NewsDetailSerializer,
    NewsListSerializer,
    NewsManageSerializer,
)
from config.pagination import NewsPagination


class CategoryListView(ListAPIView):
    """
    Daftar kategori yang dipakai berita terbit (tanpa paginasi).

    Dipakai frontend untuk menampilkan pilihan filter ``?kategori=``
    pada halaman daftar berita.
    """

    serializer_class = CategorySerializer
    pagination_class = None

    def get_queryset(self):
        return Category.objects.filter(news__status=News.Status.PUBLISHED).distinct()


class NewsPublicViewSet(viewsets.ReadOnlyModelViewSet):
    """
    Daftar & detail berita yang sudah dipublikasikan.

    - GET /api/berita/          -> daftar (6 item per halaman, bisa pencarian)
    - GET /api/berita/{slug}/   -> detail satu berita

    Parameter query:
    - ``search=``   -> pencarian pada judul, ringkasan, dan isi
    - ``kategori=`` -> filter kategori (slug)
    """

    lookup_field = "slug"
    pagination_class = NewsPagination
    filter_backends = [SearchFilter]
    search_fields = ["title", "excerpt", "content"]

    def get_queryset(self):
        queryset = News.objects.published()
        kategori = self.request.query_params.get("kategori")
        if kategori:
            queryset = queryset.filter(categories__slug=kategori)
        return queryset.distinct()

    def get_serializer_class(self):
        if self.action == "retrieve":
            return NewsDetailSerializer
        return NewsListSerializer


class NewsManageViewSet(
    mixins.ListModelMixin,
    mixins.RetrieveModelMixin,
    mixins.CreateModelMixin,
    mixins.UpdateModelMixin,
    mixins.DestroyModelMixin,
    viewsets.GenericViewSet,
):
    """
    Pengelolaan berita (memerlukan JWT + peran editor).

    - GET    /api/kelola/berita/       -> daftar semua berita (termasuk draft)
    - POST   /api/kelola/berita/       -> membuat berita
    - GET    /api/kelola/berita/{id}/  -> detail satu berita
    - PUT/PATCH /api/kelola/berita/{id}/ -> mengubah berita
    - DELETE /api/kelola/berita/{id}/  -> menghapus berita

    Parameter query: ``search=`` dan ``status=draft|published``.
    """

    permission_classes = [IsAuthenticated, IsContentEditor]
    authentication_classes = [JWTAuthentication]
    serializer_class = NewsManageSerializer
    filter_backends = [SearchFilter]
    search_fields = ["title", "excerpt", "content"]

    def get_queryset(self):
        queryset = News.objects.all()
        status_param = self.request.query_params.get("status")
        if status_param in set(News.Status.values):
            queryset = queryset.filter(status=status_param)
        return queryset

    def get_serializer_class(self):
        if self.action == "list":
            return NewsListSerializer
        if self.action == "retrieve":
            return NewsDetailSerializer
        return NewsManageSerializer
