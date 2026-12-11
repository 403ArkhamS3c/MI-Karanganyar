"""URL pengiriman pesan kontak."""

from django.urls import path

from apps.messages.views import ContactMessageCreateView

urlpatterns = [
    path("pesan/", ContactMessageCreateView.as_view(), name="kirim-pesan"),
]
