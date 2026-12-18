import { createFileRoute } from "@tanstack/react-router";
import { NempoShell } from "@/components/nempo-shell";

export const Route = createFileRoute("/family-gathering")({
  head: () => ({
    meta: [
      { title: "Family Gathering City Tour Garut, Bandung, Bogor | Nempo.id" },
      { name: "description", content: "Paket family gathering keliling Garut, Bandung, atau Bogor untuk keluarga besar, kantor, dan komunitas. Pilih kota dan tujuannya, lalu kirim ke WhatsApp Nempo.id." },
      { property: "og:title", content: "Family Gathering City Tour Garut, Bandung, Bogor | Nempo.id" },
      { property: "og:description", content: "Pilih kota, lama perjalanan, dan tujuan wisata yang kamu mau, tim Nempo.id menyusun rute dan penawarannya." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: NempoShell,
});
