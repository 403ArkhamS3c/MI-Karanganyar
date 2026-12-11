"""Registrasi model profil pada Django Admin."""

from django.contrib import admin

from apps.profile.models import Profile


@admin.register(Profile)
class ProfileAdmin(admin.ModelAdmin):
    list_display = ["name", "headmaster", "accreditation", "student_count", "teacher_count", "updated_at"]
    search_fields = ["name", "headmaster", "email"]
    fieldsets = (
        ("Identitas", {"fields": ("name", "tagline", "logo", "description")}),
        ("Kontak", {"fields": ("address", "phone", "email", "website")}),
        ("Data Pokok", {"fields": ("founded_date", "accreditation", "headmaster", "student_count", "teacher_count")}),
        ("Visi & Misi", {"fields": ("vision", "mission")}),
    )
