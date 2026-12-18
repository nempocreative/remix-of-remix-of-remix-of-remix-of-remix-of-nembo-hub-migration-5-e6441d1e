import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { mainNavItems } from "./main-nav-items";
import { PROMO_MITRA } from "./promo-mitra";

const routeSource = readFileSync(resolve(process.cwd(), "src/nempo-app.tsx"), "utf8");
const registeredPaths = [...routeSource.matchAll(/<Route path="([^"]+)"/g)].map((m) => m[1]);

describe("menu Promo", () => {
  it("membuka halaman pilihan brand dulu, bukan langsung promo satu brand", () => {
    expect(mainNavItems.find((i) => i.id === "promo")?.href).toBe("/promo");
    expect(registeredPaths).toContain("/promo");
  });

  it("setiap brand punya penjelasan dan halaman promo yang terdaftar", () => {
    expect(PROMO_MITRA.length).toBeGreaterThan(0);
    for (const m of PROMO_MITRA) {
      expect(m.tentang.length).toBeGreaterThan(40);
      expect(registeredPaths).toContain(m.href);
    }
  });

  it("GGS tampil sebagai mitra dan promonya berakhir setelah 31 Desember 2026 WIB", () => {
    const ggs = PROMO_MITRA.find((m) => m.id === "ggs");
    expect(ggs?.href).toBe("/promo-ggs-beauty");
    expect(ggs?.aktif(new Date("2026-12-31T16:59:00Z"))).toBe(true);
    expect(ggs?.aktif(new Date("2026-12-31T17:00:00Z"))).toBe(false);
  });
});
