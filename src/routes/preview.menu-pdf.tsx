import { createFileRoute } from "@tanstack/react-router";
import MenuPdfPreview from "@/components/preview-menu-pdf-page";

const title = "Preview Menu PDF Dapur Ambu — Nempo.id Creative Company";
const description = "Lihat Menu PDF empat halaman untuk Dapur Ambu, dengan desain masakan Sunda, daftar menu dan harga. Dibuat oleh Nempo.id.";

export const Route = createFileRoute("/preview/menu-pdf")({
  head: () => ({ meta: [
    { title }, { name: "description", content: description },
    { property: "og:title", content: title }, { property: "og:description", content: description },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: MenuPdfPreview,
});
