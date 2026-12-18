import { openRegions } from "@/data/community-recruitment";
import welcomeVideoPosterUrl from "@/assets/videos/kala-muda-welcome-poster.webp";

/**
 * Beranda carousel slide that plays the Nempo Community × Kala Muda welcome video.
 * The copy sits on top of the video like every other banner slide.
 */
export interface KalaMudaWelcomeSlide {
  kind: "welcome-video";
  title: string;
  description: string;
  label: string;
  cta: string;
  /** Wilayah yang sedang dibuka, tampil sebagai label kecil di banner. */
  regions: readonly string[];
  /** Where the call-to-action button goes. */
  href: string;
  instagramHandle: string;
  image: string;
  /** Left empty on purpose: tapping the video must not navigate away. */
  link: string;
}

export const KALA_MUDA_WELCOME_SLIDE: KalaMudaWelcomeSlide = {
  kind: "welcome-video",
  title: "Ayo gabung komunitas anak muda",
  description: "Daftar gratis ke komunitas anak muda Jawa Barat. Cuma 1 menit.",
  label: "PENDAFTARAN DIBUKA",
  cta: "Daftar sekarang",
  regions: openRegions,
  href: "/recruitment",
  instagramHandle: "nempo.id",
  image: welcomeVideoPosterUrl,
  link: "",
};
