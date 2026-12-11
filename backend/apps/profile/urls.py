"""URL endpoint profil madrasah."""

from django.urls import path

from apps.profile.views import ProfileDetailView

urlpatterns = [
    path("", ProfileDetailView.as_view(), name="profil"),
]
