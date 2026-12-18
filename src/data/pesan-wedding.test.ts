import { describe, expect, it } from "vitest";
import { perkiraanWedding, pesanWedding, rapikanLokasi, waWeddingUrl } from "./pesan-wedding";

const dasar = { paket: "Signature", adat: "", tanggal: "", lokasi: "", tamu: "" };

describe("formulir konsultasi wedding", () => {
  it("menjumlahkan paket WO dengan tarif spesial adat", () => {
    expect(perkiraanWedding({ paket: "Essential", adat: "" })).toBe(2500000);
    expect(perkiraanWedding({ paket: "Signature", adat: "Dengan musik live" })).toBe(6800000);
    expect(perkiraanWedding({ paket: "Premium", adat: "Tanpa musik live" })).toBe(7800000);
  });
  it("menulis pesan per bagian dengan semua isian", () => {
    const t = pesanWedding({ paket: "Premium", adat: "Dengan musik live", tanggal: "2027-06-12", lokasi: "Gedung Lasminingrat, Garut", tamu: "300–500" });
    expect(t).toContain("*WEDDING ORGANIZER PREMIUM*");
    expect(t).toContain("*Acara*\nTanggal: Sabtu, 12 Juni 2027\nLokasi: Gedung Lasminingrat, Garut\nJumlah tamu: 300–500 orang");
    expect(t).toContain("*Pilihan Layanan*\nPaket WO: Premium (Rp6.000.000)\nUpacara adat Sunda: Dengan musik live (Rp2.800.000)\nPerkiraan biaya: Rp8.800.000");
  });
  it("isian kosong ditulis belum ditentukan dan adat tidak pakai", () => {
    const t = pesanWedding(dasar);
    expect(t).toContain("Tanggal: Belum ditentukan");
    expect(t).toContain("Lokasi: Belum ditentukan");
    expect(t).toContain("Jumlah tamu: Belum ditentukan");
    expect(t).toContain("Upacara adat Sunda: Tidak pakai");
    expect(t).toContain("Perkiraan biaya: Rp4.000.000");
  });
  it("membersihkan ketikan lokasi dan menolak pilihan di luar daftar", () => {
    expect(rapikanLokasi("  *Gedung*\n _A_  ")).toBe("Gedung A");
    expect(rapikanLokasi("x".repeat(200))).toHaveLength(80);
    const t = pesanWedding({ ...dasar, paket: "Gratis", adat: "Bonus", tamu: "sejuta" });
    expect(t).toContain("Paket WO: Signature");
    expect(t).toContain("Upacara adat Sunda: Tidak pakai");
    expect(t).toContain("Jumlah tamu: Belum ditentukan");
  });
  it("tidak memakai kata vendor", () => {
    expect(pesanWedding(dasar).toLowerCase()).not.toContain("vendor");
    expect(waWeddingUrl(dasar)).toContain("?text=");
  });
});
