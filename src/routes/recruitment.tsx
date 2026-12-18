import { createFileRoute } from "@tanstack/react-router";
import { NempoShell } from "@/components/nempo-shell";

export const Route = createFileRoute("/recruitment")({
  head: () => ({
    meta: [
      { title: "Recruitment — Gabung Nempo Community × Kala Muda" },
      { name: "description", content: "Daftar Nempo Community × Kala Muda untuk siswa SMK, mahasiswa, dan fresh graduate. Dapatkan sertifikat setelah minimal 6 bulan aktif berkarya bersama tim." },
      { property: "og:title", content: "Recruitment — Gabung Nempo Community × Kala Muda" },
      { property: "og:description", content: "Gabung Nempo Community × Kala Muda untuk siswa SMK, mahasiswa, dan fresh graduate; belajar bersama tim dan dapatkan sertifikat setelah minimal 6 bulan aktif." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: NempoShell,
});