"""Registrasi model agenda pada Django Admin."""

from django.contrib import admin

from apps.agenda.models import Agenda


@admin.register(Agenda)
class AgendaAdmin(admin.ModelAdmin):
    list_display = ["title", "start_time", "end_time", "location", "is_published"]
    list_filter = ["is_published", "start_time"]
    search_fields = ["title", "description", "location"]
    list_editable = ["is_published"]
    ordering = ["start_time"]
