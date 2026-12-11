"""Model profil dan identitas madrasah."""

from django.db import models


class Profile(models.Model):
    """Profil madrasah (disimpan sebagai satu baris data)."""

    name = models.CharField("Nama madrasah", max_length=200)
    tagline = models.CharField("Tagline", max_length=300, blank=True)
    description = models.TextField("Deskripsi", blank=True)
    address = models.TextField("Alamat", blank=True)
    phone = models.CharField("Telepon", max_length=50, blank=True)
    email = models.EmailField("Email", blank=True)
    website = models.URLField("Website", blank=True)
    founded_date = models.DateField("Tanggal berdiri", null=True, blank=True)
    accreditation = models.CharField("Akreditasi", max_length=50, blank=True)
    headmaster = models.CharField("Kepala madrasah", max_length=200, blank=True)
    student_count = models.PositiveIntegerField("Jumlah siswa", null=True, blank=True)
    teacher_count = models.PositiveIntegerField("Jumlah guru & karyawan", null=True, blank=True)
    vision = models.TextField("Visi", blank=True)
    mission = models.JSONField(
        "Misi",
        default=list,
        blank=True,
        help_text="Daftar butir misi dalam bentuk list teks.",
    )
    logo = models.ImageField("Logo", upload_to="profile/", blank=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Profil madrasah"
        verbose_name_plural = "Profil madrasah"

    def __str__(self) -> str:
        return self.name

    @classmethod
    def get_solo(cls):
        """Ambil profil pertama (atau None bila belum ada)."""
        return cls.objects.order_by("pk").first()
