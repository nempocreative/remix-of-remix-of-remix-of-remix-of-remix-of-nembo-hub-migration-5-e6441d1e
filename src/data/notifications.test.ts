import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { buildNotifications, ggsPromoNotification, notificationItems } from "./notifications";

const routeSource = readFileSync(resolve(process.cwd(), "src/nempo-app.tsx"), "utf8");
const registeredPaths = [...routeSource.matchAll(/<Route path="([^"]+)"/g)].map((m) => m[1]);

describe("isi notifikasi", () => {
  it("hanya empat: ajakan join, buat event, cek medsos, daftar lomba", () => {
    expect(notificationItems).toHaveLength(4);
    const titles = notificationItems.map((n) => n.title.toLowerCase()).join(" | ");
    expect(titles).toContain("join");
    expect(titles).toContain("acara");
    expect(titles).toContain("medsos");
    expect(titles).toContain("jaipong");
  });

  it("notifikasi lomba menunjuk halaman lomba dan menyebut coming soon", () => {
    const lomba = notificationItems.find((n) => n.href === "/lomba");
    expect(lomba?.title).toContain("Pasanggiri Jaipong");
    expect(lomba?.message).toContain("Coming Soon 2027");
    expect(lomba?.message).toContain("25 peserta");
  });

  it("setiap tautan menunjuk halaman yang terdaftar", () => {
    for (const item of notificationItems) {
      expect(registeredPaths).toContain(item.href.split("#", 1)[0]);
    }
  });

  it("promo GGS tampil paling atas selama promo berlaku dan hilang setelah berakhir", () => {
    const aktif = buildNotifications(new Date("2026-12-16T04:00:00Z"));
    expect(aktif[0]?.href).toBe("/promo-ggs-beauty");
    expect(aktif[0]?.title).toContain("Diskon 30%");
    expect(aktif[0]?.message).toContain("GGSXNEMPO");
    expect(aktif).toHaveLength(5);
    const selesai = buildNotifications(new Date("2027-01-01T04:00:00Z"));
    expect(selesai.some((n) => n.href === "/promo-ggs-beauty")).toBe(false);
    expect(registeredPaths).toContain(ggsPromoNotification.href);
  });
});
