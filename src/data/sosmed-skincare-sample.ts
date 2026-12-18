import ulasanPelanggan from "@/assets/sosmed-skincare/ulasan-pelanggan.webp";
import kataPengguna from "@/assets/sosmed-skincare/kata-pengguna.webp";
import caraPakai from "@/assets/sosmed-skincare/cara-pakai.webp";
import kandunganUtama from "@/assets/sosmed-skincare/kandungan-utama.webp";
import pelembapWajah from "@/assets/sosmed-skincare/pelembap-wajah.webp";
import kandunganTeruji from "@/assets/sosmed-skincare/kandungan-teruji.webp";
import hitungMundur from "@/assets/sosmed-skincare/hitung-mundur.webp";
import manfaat from "@/assets/sosmed-skincare/manfaat.webp";
import semuaJenisKulit from "@/assets/sosmed-skincare/semua-jenis-kulit.webp";
import type { SosmedSamplePost } from "./sosmed-food-sample";

/** Contoh feed kategori Skin Care untuk brand rekaan "Embun" (gambar dibuat dengan AI). */
export const SOSMED_SKINCARE_SAMPLE = {
  handle: "embun.skin",
  brand: "Embun",
  tagline: "Kulit lembap, tampil percaya diri.",
  stats: [
    { value: "180", label: "posts" },
    { value: "32K", label: "followers" },
    { value: "120", label: "following" },
  ],
  posts: [
    { id: "ulasan-pelanggan", title: "Ulasan Pelanggan", image: ulasanPelanggan },
    { id: "kata-pengguna", title: "Kata Pengguna", image: kataPengguna },
    { id: "cara-pakai", title: "Cara Pakai", image: caraPakai },
    { id: "kandungan-utama", title: "3 Kandungan Utama", image: kandunganUtama },
    { id: "pelembap-wajah", title: "Pelembap Wajah", image: pelembapWajah },
    { id: "kandungan-teruji", title: "Kandungan Teruji", image: kandunganTeruji },
    { id: "hitung-mundur", title: "Hitung Mundur Lebaran", image: hitungMundur },
    { id: "manfaat", title: "Manfaat Produk", image: manfaat },
    { id: "semua-jenis-kulit", title: "Semua Jenis Kulit", image: semuaJenisKulit },
  ] satisfies SosmedSamplePost[],
};
