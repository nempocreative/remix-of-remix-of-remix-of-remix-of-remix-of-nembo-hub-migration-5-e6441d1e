import { createFileRoute, notFound } from "@tanstack/react-router";
import { NempoShell } from "@/components/nempo-shell";
import { isRetiredAdminPath } from "@/lib/public-route-policy";

// All NEMPO pages (event, services, year book, program, ...) are
// matched inside the app itself; this catch-all hands every path to it.
export const Route = createFileRoute("/$")({
  beforeLoad: ({ params }) => {
    if (isRetiredAdminPath(params._splat ?? '')) throw notFound();
  },
  head: () => ({
    meta: [
      { title: "Nempo.id — Creative Company Jawa Barat" },
      {
        name: "description",
        content:
          "Halaman Nempo.id: layanan acara, wedding, undangan digital, sosmed, website, desain, talent, dan sistem usaha di Garut.",
      },
      { property: "og:title", content: "Nempo.id — Creative Company Jawa Barat" },
      {
        property: "og:description",
        content:
          "Event, wedding, dan layanan kreatif bareng Nempo.id.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: NempoShell,
});
