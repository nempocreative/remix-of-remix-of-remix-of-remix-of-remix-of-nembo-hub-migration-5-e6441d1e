import ruangMenginspirasi from "@/assets/sosmed-perumahan/ruang-menginspirasi.webp";
import lebihDariRumah from "@/assets/sosmed-perumahan/lebih-dari-rumah.webp";
import hunianModern from "@/assets/sosmed-perumahan/hunian-modern.webp";
import bukaPintu from "@/assets/sosmed-perumahan/buka-pintu.webp";
import rumahPertama from "@/assets/sosmed-perumahan/rumah-pertama.webp";
import pondasiKuat from "@/assets/sosmed-perumahan/pondasi-kuat.webp";
import siapHuni from "@/assets/sosmed-perumahan/siap-huni.webp";
import rencanaJadiKenyataan from "@/assets/sosmed-perumahan/rencana-jadi-kenyataan.webp";
import tempatTernyaman from "@/assets/sosmed-perumahan/tempat-ternyaman.webp";
import type { SosmedSamplePost } from "./sosmed-food-sample";

/** Contoh feed kategori Perumahan untuk brand rekaan "Sawala Residence" (gambar dibuat dengan AI). */
export const SOSMED_PERUMAHAN_SAMPLE = {
  handle: "sawala.residence",
  brand: "Sawala Residence",
  tagline: "Hunian asri untuk keluarga.",
  stats: [
    { value: "96", label: "posts" },
    { value: "18K", label: "followers" },
    { value: "85", label: "following" },
  ],
  posts: [
    { id: "ruang-menginspirasi", title: "Ruang yang Menginspirasi", image: ruangMenginspirasi },
    { id: "lebih-dari-rumah", title: "Lebih dari Sekadar Rumah", image: lebihDariRumah },
    { id: "hunian-modern", title: "Hunian Modern", image: hunianModern },
    { id: "buka-pintu", title: "Buka Pintu", image: bukaPintu },
    { id: "rumah-pertama", title: "Wujudkan Rumah Pertama", image: rumahPertama },
    { id: "pondasi-kuat", title: "Pondasi Kuat", image: pondasiKuat },
    { id: "siap-huni", title: "Siap Huni", image: siapHuni },
    { id: "rencana-jadi-kenyataan", title: "Dari Rencana jadi Kenyataan", image: rencanaJadiKenyataan },
    { id: "tempat-ternyaman", title: "Pulang ke Tempat Ternyaman", image: tempatTernyaman },
  ] satisfies SosmedSamplePost[],
};
