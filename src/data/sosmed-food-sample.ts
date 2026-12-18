import ayamGeprek from "@/assets/sosmed-food/ayam-geprek.webp";
import nasiBakar from "@/assets/sosmed-food/nasi-bakar.webp";
import esCampur from "@/assets/sosmed-food/es-campur.webp";
import laukPendamping from "@/assets/sosmed-food/lauk-pendamping.webp";
import sarapanHemat from "@/assets/sosmed-food/sarapan-hemat.webp";
import seriPedas from "@/assets/sosmed-food/seri-pedas.webp";
import ayamBakar from "@/assets/sosmed-food/ayam-bakar.webp";
import minumanSignature from "@/assets/sosmed-food/minuman-signature.webp";
import igaBakar from "@/assets/sosmed-food/iga-bakar.webp";

export interface SosmedSamplePost {
  id: string;
  title: string;
  image: string;
}

/** Contoh feed kategori Food untuk brand rekaan "Warung Lada" (gambar dibuat dengan AI). */
export const SOSMED_FOOD_SAMPLE = {
  handle: "warunglada",
  brand: "Warung Lada",
  tagline: "Pedasnya bikin nagih.",
  stats: [
    { value: "200", label: "posts" },
    { value: "50K", label: "followers" },
    { value: "100", label: "following" },
  ],
  posts: [
    { id: "nasi-bakar", title: "Nasi Bakar", image: nasiBakar },
    { id: "ayam-geprek", title: "Ayam Geprek", image: ayamGeprek },
    { id: "es-campur", title: "Es Campur", image: esCampur },
    { id: "lauk-pendamping", title: "Lauk Pendamping", image: laukPendamping },
    { id: "sarapan-hemat", title: "Sarapan Hemat", image: sarapanHemat },
    { id: "seri-pedas", title: "Seri Pedas", image: seriPedas },
    { id: "ayam-bakar", title: "Ayam Bakar", image: ayamBakar },
    { id: "minuman-signature", title: "Minuman Signature", image: minumanSignature },
    { id: "iga-bakar", title: "Iga Bakar", image: igaBakar },
  ] satisfies SosmedSamplePost[],
};
