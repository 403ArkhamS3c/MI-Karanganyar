"""Konfigurasi pagination DRF."""

from rest_framework.pagination import PageNumberPagination


class DefaultPagination(PageNumberPagination):
    """Pagination umum: 10 item per halaman, maksimal 50 per permintaan."""

    page_size = 10
    page_size_query_param = "page_size"
    max_page_size = 50


class NewsPagination(PageNumberPagination):
    """
    Pagination khusus berita: tepat 6 item per halaman.

    Tidak menyediakan ``page_size_query_param`` agar kontrak
    "maksimal 6 berita per halaman" tidak bisa dilanggar client.
    """

    page_size = 6
