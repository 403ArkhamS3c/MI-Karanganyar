"""Registrasi model berita pada Django Admin."""

from django.contrib import admin
from django.utils.html import format_html

from apps.news.models import Category, News


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ["name", "slug"]
    prepopulated_fields = {"slug": ("name",)}
    search_fields = ["name", "slug"]


@admin.register(News)
class NewsAdmin(admin.ModelAdmin):
    list_display = ["title", "status", "image_tag", "published_at", "updated_at"]
    list_filter = ["status", "categories", "published_at"]
    search_fields = ["title", "slug", "excerpt", "content"]
    prepopulated_fields = {"slug": ("title",)}
    filter_horizontal = ["categories"]
    date_hierarchy = "published_at"
    list_editable = ["status"]
    ordering = ["-published_at", "-created_at"]
    readonly_fields = ["created_at", "updated_at", "source_url"]

    fieldsets = (
        ("Konten", {"fields": ("title", "slug", "excerpt", "content", "image", "categories")}),
        ("Publikasi", {"fields": ("status", "published_at", "source_url")}),
        ("Waktu", {"fields": ("created_at", "updated_at")}),
    )

    @admin.display(description="Gambar")
    def image_tag(self, obj):
        if obj.image:
            return format_html(
                '<img src="{}" style="max-height: 40px; border-radius: 4px;" />',
                obj.image.url,
            )
        return "—"
