"""Serializer berita (publik & pengelolaan)."""

from django.utils import timezone
from PIL import Image
from rest_framework import serializers

from apps.news.models import Category, News

# Tipe file gambar yang diizinkan (divalidasi dari konten file, bukan ekstensi).
ALLOWED_IMAGE_CONTENT_TYPES = ("image/jpeg", "image/png", "image/webp")
ALLOWED_IMAGE_FORMATS = ("JPEG", "PNG", "WEBP")
MAX_IMAGE_SIZE_BYTES = 2 * 1024 * 1024  # 2 MB


def validate_news_image(image) -> None:
    """Validasi tipe dan ukuran file gambar berita."""
    content_type = getattr(image, "content_type", None)
    if content_type and content_type not in ALLOWED_IMAGE_CONTENT_TYPES:
        raise serializers.ValidationError(
            "Tipe file tidak diizinkan. Gunakan JPEG, PNG, atau WebP."
        )
    if image.size > MAX_IMAGE_SIZE_BYTES:
        raise serializers.ValidationError("Ukuran gambar maksimal 2 MB.")
    # Pastikan konten file benar-benar gambar yang valid (bukan sekadar ekstensi).
    try:
        image.seek(0)
        with Image.open(image) as opened:
            image_format = (opened.format or "").upper()
            opened.verify()
        image.seek(0)
    except Exception as exc:  # noqa: BLE001 - Pillow membangun banyak jenis error
        raise serializers.ValidationError("File bukan gambar yang valid.") from exc
    if image_format not in ALLOWED_IMAGE_FORMATS:
        raise serializers.ValidationError(
            "Format gambar tidak diizinkan. Gunakan JPEG, PNG, atau WebP."
        )


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ["id", "name", "slug"]
        read_only_fields = fields


class NewsListSerializer(serializers.ModelSerializer):
    """Serializer untuk daftar berita (tanpa isi lengkap)."""

    categories = CategorySerializer(many=True, read_only=True)

    class Meta:
        model = News
        fields = [
            "id",
            "title",
            "slug",
            "excerpt",
            "image",
            "status",
            "published_at",
            "categories",
            "source_url",
        ]
        read_only_fields = fields


class NewsDetailSerializer(NewsListSerializer):
    """Serializer untuk detail berita (termasuk isi lengkap)."""

    class Meta(NewsListSerializer.Meta):
        fields = NewsListSerializer.Meta.fields + ["content", "created_at", "updated_at"]
        read_only_fields = fields


class NewsManageSerializer(serializers.ModelSerializer):
    """Serializer untuk membuat/mengubah berita melalui /api/kelola/berita/."""

    categories = serializers.PrimaryKeyRelatedField(
        many=True, queryset=Category.objects.all(), required=False
    )

    class Meta:
        model = News
        fields = [
            "id",
            "title",
            "slug",
            "excerpt",
            "content",
            "image",
            "status",
            "published_at",
            "categories",
            "source_url",
            "created_at",
            "updated_at",
        ]
        read_only_fields = ["id", "created_at", "updated_at"]

    def validate_title(self, value):
        if not value or not value.strip():
            raise serializers.ValidationError("Judul berita tidak boleh kosong.")
        return value.strip()

    def validate_content(self, value):
        if not value or not value.strip():
            raise serializers.ValidationError("Isi berita tidak boleh kosong.")
        return value

    def validate_image(self, value):
        validate_news_image(value)
        return value

    def validate(self, attrs):
        """Saat dipublikasikan, waktu publikasi wajib ada (isi otomatis bila kosong)."""
        status_value = attrs.get("status", getattr(self.instance, "status", None))
        published_at = attrs.get("published_at", getattr(self.instance, "published_at", None))
        if status_value == News.Status.PUBLISHED and not published_at:
            attrs["published_at"] = timezone.now()
        return attrs
