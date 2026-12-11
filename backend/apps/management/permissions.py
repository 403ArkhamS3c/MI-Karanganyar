"""Permission khusus untuk endpoint pengelolaan."""

from rest_framework.permissions import BasePermission


class IsContentEditor(BasePermission):
    """
    Hanya pengguna dengan peran editor yang boleh mengelola konten.

    Peran ditentukan oleh salah satu kondisi berikut:
    - ``is_superuser`` (admin penuh),
    - ``is_staff`` (petugas administrasi),
    - anggota grup ``editor`` atau ``admin``.

    Pengguna yang sudah login tetapi tidak memiliki peran akan menerima 403.
    """

    message = "Anda tidak memiliki izin untuk mengelola konten."

    EDITOR_GROUPS = ("editor", "admin")

    def has_permission(self, request, view) -> bool:
        user = request.user
        if not (user and user.is_authenticated and user.is_active):
            return False
        if user.is_superuser or user.is_staff:
            return True
        return user.groups.filter(name__in=self.EDITOR_GROUPS).exists()
