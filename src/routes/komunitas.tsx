import { createFileRoute } from "@tanstack/react-router";
import { NempoShell } from "@/components/nempo-shell";

export const Route = createFileRoute("/komunitas")({
  head: () => ({
    meta: [
      { title: "Nempo Community × Kala Muda & Crew — Nempo Garut" },
      { name: "description", content: "Kenali komunitas Nempo Community × Kala Muda, Crew Nempo, kegiatan bersama, dan pilihan minat untuk berkarya di Jawa Barat." },
      { property: "og:title", content: "Nempo Community × Kala Muda & Crew — Nempo Garut" },
      { property: "og:description", content: "Temui Crew Nempo dan bergabung dengan kegiatan komunitas Nempo Community × Kala Muda di Jawa Barat." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: NempoShell,
});