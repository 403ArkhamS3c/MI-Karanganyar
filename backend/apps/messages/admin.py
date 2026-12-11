"""Registrasi model pesan kontak pada Django Admin."""

from django.contrib import admin

from apps.messages.models import ContactMessage


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ["name", "email", "subject", "is_read", "created_at"]
    list_filter = ["is_read", "created_at"]
    search_fields = ["name", "email", "subject", "body"]
    list_editable = ["is_read"]
    ordering = ["-created_at"]
    # Konten pesan hanya boleh dibaca, tidak diubah melalui admin.
    readonly_fields = ["name", "email", "subject", "body", "created_at", "updated_at"]

    def has_add_permission(self, request):
        return False
