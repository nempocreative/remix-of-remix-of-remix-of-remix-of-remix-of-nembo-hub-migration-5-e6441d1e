import { describe, expect, it } from "vitest";
import { festiveSeason } from "./festive-season";

describe("festiveSeason", () => {
  it("aktif sepanjang Desember dan menyebut tahun berikutnya", () => {
    expect(festiveSeason(new Date("2026-12-15T18:59:00Z"))).toEqual({ active: true, newYear: 2027 });
  });
  it("mulai 1 Desember pukul 00.00 WIB", () => {
    expect(festiveSeason(new Date("2026-11-30T16:59:59Z")).active).toBe(false);
    expect(festiveSeason(new Date("2026-11-30T17:00:00Z")).active).toBe(true);
  });
  it("berakhir setelah 7 Januari WIB dan tetap menyebut tahun yang baru", () => {
    expect(festiveSeason(new Date("2027-01-07T16:59:59Z"))).toEqual({ active: true, newYear: 2027 });
    expect(festiveSeason(new Date("2027-01-07T17:00:00Z")).active).toBe(false);
  });
});
