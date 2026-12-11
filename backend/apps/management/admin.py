"""Registrasi model pengurus pada Django Admin."""

from django.contrib import admin

from apps.management.models import ManagementMember


@admin.register(ManagementMember)
class ManagementMemberAdmin(admin.ModelAdmin):
    list_display = ["name", "position", "period", "order", "is_published"]
    list_filter = ["is_published", "position"]
    search_fields = ["name", "position"]
    list_editable = ["order", "is_published"]
    ordering = ["order", "name"]
