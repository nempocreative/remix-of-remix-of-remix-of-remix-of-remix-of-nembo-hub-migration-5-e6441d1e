/**
 * Brand yang sedang bekerja sama promo dengan Nempo, ditampilkan di halaman pilihan /promo.
 * Browser-safe. Menambah mitra baru cukup menambah satu entri di sini; nilai promo
 * (diskon, kode, masa berlaku) tetap diambil dari modul data promo mitranya sendiri.
 */
import ggsSampul from "@/assets/home-services/ggs-promo-mahasiswa-nail-barber.webp";
import {
  GGS_KATEGORI,
  GGS_PROMO_BERLAKU_SAMPAI,
  GGS_PROMO_DISKON_PERSEN,
  GGS_PROMO_KODE,
  GGS_STUDIO,
  promoGgsAktif,
} from "@/data/ggs-beauty-promo";

export type PromoMitra = {
  id: string;
  brand: string;
  /** Jenis usaha, satu baris pendek. */
  jenis: string;
  /** Penjelasan singkat tentang brand. */
  tentang: string;
  layanan: string[];
  instagram: string[];
  sampul: string;
  /** Tema warna kartu; "ggs" memakai token --ggs-*. */
  tema: "ggs";
  promo: { judul: string; kode: string; berlakuSampai: string };
  /** Halaman promo. Harus rute yang terdaftar di src/nempo-app.tsx. */
  href: string;
  aktif: (now: Date) => boolean;
};

export const PROMO_MITRA: PromoMitra[] = [
  {
    id: "ggs",
    brand: "GGS Beauty & Barber",
    jenis: "Salon, spa, dan barber shop",
    tentang:
      "GGS punya dua studio: GGS Beauty, salon dan spa untuk cewek, dan GGS Barber, barber shop untuk cowok. Pesan lewat Nempo, pesananmu langsung masuk ke WhatsApp studionya.",
    layanan: [...new Set(GGS_KATEGORI.map((k) => k.label))],
    instagram: GGS_STUDIO.map((s) => s.instagram),
    sampul: ggsSampul,
    tema: "ggs",
    promo: {
      judul: `Diskon ${GGS_PROMO_DISKON_PERSEN}% treatment tertentu`,
      kode: GGS_PROMO_KODE,
      berlakuSampai: GGS_PROMO_BERLAKU_SAMPAI,
    },
    href: "/promo-ggs-beauty",
    aktif: promoGgsAktif,
  },
];
