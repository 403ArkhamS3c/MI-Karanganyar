"""URL daftar pengurus."""

from django.urls import path

from apps.management.views import PengurusListView

urlpatterns = [
    path("", PengurusListView.as_view(), name="pengurus"),
]
