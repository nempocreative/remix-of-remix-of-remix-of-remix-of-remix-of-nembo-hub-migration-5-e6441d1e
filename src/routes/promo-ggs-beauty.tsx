import { createFileRoute } from "@tanstack/react-router";
import { NempoShell } from "@/components/nempo-shell";

export const Route = createFileRoute("/promo-ggs-beauty")({
  head: () => ({
    meta: [
      { title: "Promo Nataru GGS Beauty — Diskon 30% lewat Nempo.id" },
      { name: "description", content: "Pesan treatment GGS Beauty lewat Nempo dan dapatkan diskon 30% untuk treatment tertentu dengan kode GGSXNEMPO. Berlaku sampai 31 Desember 2026." },
      { property: "og:title", content: "Promo Nataru GGS Beauty — Diskon 30% lewat Nempo.id" },
      { property: "og:description", content: "Diskon 30% treatment tertentu GGS Beauty dengan kode GGSXNEMPO, pesan lewat WhatsApp Nempo. Berlaku sampai 31 Desember 2026." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: NempoShell,
});
