import { createFileRoute } from "@tanstack/react-router";
import { NempoShell } from "@/components/nempo-shell";

export const Route = createFileRoute("/pesanan")({
  head: () => ({
    meta: [
      { title: "Pesanan — Nempo.id" },
      { name: "description", content: "Lihat treatment yang kamu pilih, isi formulir reservasi, lalu kirim pesanan ke WhatsApp dengan kode promo Nempo." },
      { property: "og:title", content: "Pesanan — Nempo.id" },
      { property: "og:description", content: "Isi formulir reservasi dan kirim pesanan treatment ke WhatsApp dengan kode promo Nempo." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: NempoShell,
});
