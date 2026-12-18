import { createFileRoute } from "@tanstack/react-router";
import { NempoShell } from "@/components/nempo-shell";

export const Route = createFileRoute("/promo")({
  head: () => ({
    meta: [
      { title: "Promo Mitra — Nempo.id" },
      { name: "description", content: "Brand yang sedang bekerja sama promo dengan Nempo.id. Kenali brandnya, lalu pilih promo yang mau dipakai." },
      { property: "og:title", content: "Promo Mitra — Nempo.id" },
      { property: "og:description", content: "Pilih brand mitra Nempo.id dan lihat promo yang sedang berlaku." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: NempoShell,
});
