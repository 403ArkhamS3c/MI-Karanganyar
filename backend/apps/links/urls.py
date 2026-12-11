"""URL daftar tautan eksternal."""

from django.urls import path

from apps.links.views import LinkListView

urlpatterns = [
    path("", LinkListView.as_view(), name="tautan"),
]
