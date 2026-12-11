"""Registrasi model layanan pada Django Admin."""

from django.contrib import admin

from apps.services.models import Service


@admin.register(Service)
class ServiceAdmin(admin.ModelAdmin):
    list_display = ["title", "slug", "order", "is_published", "updated_at"]
    list_filter = ["is_published"]
    search_fields = ["title", "slug", "description"]
    list_editable = ["order", "is_published"]
    prepopulated_fields = {"slug": ("title",)}
    ordering = ["order", "title"]
