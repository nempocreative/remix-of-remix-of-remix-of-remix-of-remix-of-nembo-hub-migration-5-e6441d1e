<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->
- Mount the shared app download offer above the Nempo and Raksa footers, not in the global router; show install instructions inline on demand; why: the download offer must not cover page content or bottom navigation.
- The legacy CSS transform marks only Nempo Creative Team's own declarations important, including when merged into layered bundles; why: deployment chunk ordering must not override the preview's team design, while the carousel's inline movement remains free.
- Render the existing Crew carousel in the community page, with an explicit community leaf route mounting NempoShell; why: preserve member photos and interactions while keeping the homepage free of the Crew section and giving the community its own metadata.
- Keep the three homepage digital offers and order-message pricing in browser-safe data, rendered after the upcoming-event section beneath the company introduction; why: upcoming events come first without duplicating the navigation grid.

- Product examples use dedicated leaf routes outside the shared site shell; their media (and the homepage digital-offer thumbnails) is tracked in `src/assets/digital-preview/` next to its pointer and code imports the real file; why: each preview opens as a focused example, and the media must survive a remix or a deploy outside Lovable.
- The homepage digital offers show one whole card per slide on phones, two on tablets and three on wide screens, never a partly visible card; why: the owner wants the packages in one precise row on every screen.
- Reset the digital-offer carousel to its first card on mount and auto-advance only while it is visible, looping without disabling autoplay on pointer, wheel, focus or dot selection; why: refreshing must show Link Bio and visitor interactions must not permanently stop the packages.

- Digital preview bodies live in route-independent components shared by leaf routes and the Nempo compatibility switch; why: preview-shell navigation must resolve the same pages as direct TanStack navigation without importing route modules.
- `/preview` redirects to the digital services chooser, in both the TanStack index route and the Nempo compatibility switch; why: the bare address must never fall through to a generic or missing page.
- Product example pages are view-only (no file download) and laid out as a phone-width column on every screen; their default text colour lives in `@layer base` so each example's own `text-*` class wins; why: the owner wants examples opened, not taken, and an unlayered colour hid the back button and titles.
- An absolutely positioned control is a plain `<button>`, not the shared `Button`; why: `Button`'s elevate classes force `position: relative`, which dropped the Link Bio share button into the flow and left a gap under the video.
- The admin CMS and the Nempo Team workspace are deleted; the `/backup` page is deleted too; retired `/admin`, `/cms`, `/team` and `/backup` paths return not found before loading the public shell, and no CMS code may return to the repo; why: the owner runs the site from embedded content.
- Client Tour and Travel offers are bundled server-only modules opened by access code, never read from the database or the team workspace; why: the owner wants offers embedded, independent of any admin.
- Recruitment has an explicit leaf route mounting NempoShell alongside its compatibility page; why: direct visits carry page-specific metadata without changing the shared public layout.
- Both public community pages share one requirements component backed by browser-safe data; why: membership conditions are never duplicated.
- Every visitor form (community, partnership, competition, seedling donation, yearbook photo) opens a prefilled WhatsApp message inside the click handler and stores nothing; no form may write to the database or upload files; why: the owner receives every submission on WhatsApp and runs the site without an admin.
- No site code reads or writes the database, and the database holds no tables or file folders: events, portfolio, banners, partners and page copy come from browser-safe data, and the legacy `/api/*` bridge answers from embedded seeds; do not add tables, seeds or schema export scripts back; why: the owner runs the site entirely from embedded content.
- Ticket checkout and ticket lookup are deleted; event pages send ticket orders to WhatsApp; why: the owner sells no tickets on the site.
- Every multi-field visitor form builds its WhatsApp message with `susunPesanWa` (`src/lib/wa-message.ts`): bold title, greeting, bold-titled sections of `Label: value` lines, closing; why: the owner wants every submission to arrive in the same tidy layout.
- Every response leaves `src/server.ts` through `withSecurityHeaders` (`src/lib/security-policy.ts`), which never overrides a header a route set itself; why: the security headers must reach every page, not sit unused in a constant.
- All new content media (images, video, audio, documents) is committed as real files inside the repo and imported from there; never reference external storage, a CDN, or a pointer without its file; why: content must survive a remix.
- Seasonal decoration (site-wide snow in `__root`, the homepage greeting typed once as the only search-field placeholder phrase during the season) is gated by `festiveSeason` in `src/lib/festive-season.ts`, computed in WIB, and skipped on product preview pages; why: server and browser must agree on the date, and the decoration must disappear on its own after the season.
- Partner promo pages keep treatments, discount, code, expiry and studio contacts in one browser-safe data module (`src/data/ggs-beauty-promo.ts`); expiry is computed in WIB and disables ordering; the order button adds the treatment to the `/pesanan` page (list plus sent-order history kept in the visitor's own browser storage by `src/hooks/use-ggs-cart.ts`, nothing sent to a server), whose form submit handler opens a `susunPesanWa` message carrying the code to the partner studio's own WhatsApp (categories whose id starts with `barber` belong to the barber studio and number, everything else to the salon; the page's Cewek/Cowok switch filters categories by that same studio), storing nothing; why: one place to change the offer, and the owner wants each studio to receive its own bookings with the Nempo code attached.
- The homepage partner promo is the first built-in hero carousel slide, added in `home.tsx` only while the promo data module says it is active; why: the owner wants the promo as banner number one, and it must never advertise an ended offer.
- GGS promo surfaces use the `--ggs-*` pink/black tokens and no star or sparkle icons; the promo page ends with the poster-style studio contact strip whose Book Now opens the `/pesanan` page; why: the owner wants GGS's own pink-black look and dislikes star icons.
- The mobile bottom navigation's fourth item is Pesanan (`/pesanan`), not Portofolio; the portfolio page stays reachable from the homepage; why: the owner wants orders one tap away.
- The `/pesanan` page adds and removes treatments in place through `GgsTreatmentPicker`, never by linking back to the promo page; why: leaving the page loses what the visitor already typed in the order form.
- `totalGgs` returns no total when any chosen treatment has a price range or a "from" price, and every surface then shows the admin-will-total text instead; why: the owner does not want a guessed amount shown.
- Order totals come from `totalGgs`; the payment account `GGS_REKENING` in the promo data module is written only into the WhatsApp order message, never rendered on `/pesanan` or any other page; why: the owner wants the account number to reach the customer only after the order is sent to WhatsApp.
- The Promo menu opens the `/promo` chooser, which lists partner brands from `src/data/promo-mitra.ts` (brand description plus a link to that brand's own promo page); banners and notifications may still link straight to one brand's promo; why: the owner wants visitors to meet the partner brand before its promo, and more partners can be added in one place.
- The Family Gathering rundown recommendation is a public server function (`src/lib/fg-rundown.functions.ts`) that sends the model only values checked against the city's own destination and activity lists plus a short pickup text, stores nothing, and never returns prices; when the key is missing or the model call fails or times out it returns `rundownTetap` (browser-safe fixed rules in `src/data/family-gathering-rundown.ts`), which the page also uses when the server is unreachable; why: visitors use it without signing in, so their input must not steer the model or leave the page.
