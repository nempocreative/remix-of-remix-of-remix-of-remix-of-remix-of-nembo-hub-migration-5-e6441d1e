import { createFileRoute } from "@tanstack/react-router";
import MenuBookPage from "@/components/preview-menu-digital-page";

const TITLE = "Menu digital Sushi Nami — Nempo.id Creative Company";
const DESCRIPTION = "Menu Digital Nempo.id: menu berfoto bergaya poster yang bisa dibalik per halaman langsung dari HP.";

export const Route = createFileRoute("/preview/menu-digital")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/preview/menu-digital" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "/preview/menu-digital" }],
  }),
  component: MenuBookPage,
});
