import { createFileRoute } from "@tanstack/react-router";
import LinkBioSamplePage from "@/components/preview-link-bio-page";

const TITLE = "Link bio Kopi Karsa — Nempo.id Creative Company";
const DESCRIPTION = "Link Bio Nempo.id: menu berfoto, promo, galeri, ulasan, jam buka, dan tombol pesan dalam satu halaman.";

export const Route = createFileRoute("/preview/link-bio")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/preview/link-bio" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "/preview/link-bio" }],
  }),
  component: LinkBioSamplePage,
});
