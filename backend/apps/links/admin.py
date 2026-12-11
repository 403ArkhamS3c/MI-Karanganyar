"""Registrasi model tautan pada Django Admin."""

from django.contrib import admin

from apps.links.models import Link


@admin.register(Link)
class LinkAdmin(admin.ModelAdmin):
    list_display = ["title", "url", "order", "is_published"]
    list_filter = ["is_published"]
    search_fields = ["title", "url", "description"]
    list_editable = ["order", "is_published"]
    ordering = ["order", "title"]
