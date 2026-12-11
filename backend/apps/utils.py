"""Utilitas bersama aplikasi backend."""

from __future__ import annotations


def generate_unique_slug(instance, value: str, slug_field: str = "slug", max_length: int = 250) -> str:
    """
    Buat slug unik dari ``value`` untuk model ``instance``.

    Jika slug sudah dipakai model lain, tambahkan akhiran ``-2``, ``-3``, dst.
    """
    from django.utils.text import slugify

    base = (slugify(value) or "tanpa-judul")[:max_length]
    slug = base
    suffix = 2
    ModelClass = instance.__class__
    while (
        ModelClass.objects.filter(**{slug_field: slug})
        .exclude(pk=instance.pk)
        .exists()
    ):
        ending = f"-{suffix}"
        slug = f"{base[: max_length - len(ending)]}{ending}"
        suffix += 1
    return slug
