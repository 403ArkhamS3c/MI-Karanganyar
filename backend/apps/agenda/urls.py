"""URL daftar agenda."""

from django.urls import path

from apps.agenda.views import AgendaListView

urlpatterns = [
    path("", AgendaListView.as_view(), name="agenda"),
]
