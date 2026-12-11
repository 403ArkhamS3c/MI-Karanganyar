"""App config untuk aplikasi pesan kontak."""

from django.apps import AppConfig


class MessagesConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "apps.messages"
    # Label berbeda agar tidak bertabrakan dengan django.contrib.messages.
    label = "contact_messages"
    verbose_name = "Pesan kontak"
