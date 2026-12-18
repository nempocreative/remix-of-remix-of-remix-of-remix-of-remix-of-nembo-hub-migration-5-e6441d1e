import { createFileRoute } from "@tanstack/react-router";
import { EVENT_SEEDS, eventSeedBySlug } from "@/data/event-seed";
import { buildNotifications } from "@/data/notifications";

// Old site endpoints (/api/events, ...) answered from content embedded in the site; no database is read.
const TABLES = new Set(["events", "event-tickets", "berita", "banners", "promo-banners", "perlombaan", "digital-services", "price-list", "talents", "partners"]);

const camel = (s: string) => s.replace(/_([a-z])/g, (_, c) => c.toUpperCase());
const toCamel = (row: Record<string, unknown>) =>
  Object.fromEntries(Object.entries(row).map(([k, v]) => [camel(k), v]));
const fallbackEvents = () =>
  EVENT_SEEDS.map((e, i) => toCamel({ id: i + 1, banner_image: e.image, ...e }));

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", "cache-control": "public, max-age=10" },
  });

export const Route = createFileRoute("/api/$")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const parts = (params._splat ?? "").split("/").filter(Boolean);
        const [name, idOrSlug] = parts;
        const cfg = name ? TABLES.has(name) : false;
        if (name !== "stats" && name !== "notifications" && !cfg) return json({ error: "Not found" }, 404);
        if (name === "notifications") return json(buildNotifications());

        // Semua isi tertanam di situs; tidak ada yang dibaca dari database.
        if (name === "stats") return json({ events: EVENT_SEEDS.length });
        if (name === "events") {
          if (parts.length === 1) return json(fallbackEvents());
          if (parts.length === 2 && idOrSlug) {
            const seed = eventSeedBySlug(idOrSlug);
            return seed ? json(toCamel({ id: 1, banner_image: seed.image, ...seed })) : json({ error: "Not found" }, 404);
          }
          if (parts.length === 3 && parts[2] === "tickets") return json([]);
        }
        return parts.length === 1 ? json([]) : json({ error: "Not found" }, 404);
      },
    },
  },
});
