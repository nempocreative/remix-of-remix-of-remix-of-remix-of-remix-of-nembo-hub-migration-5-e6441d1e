import { describe, expect, it } from "vitest";
import { pesanEo, waEoUrl } from "./pesan-eo";

const dasar = { paket: "Premium", acara: "", tanggal: "", lokasi: "", tamu: "" };

describe("formulir konsultasi event organizer", () => {
  it("menulis pesan per bagian dengan semua isian", () => {
    const t = pesanEo({ paket: "Exclusive", acara: "Konser & Festival", tanggal: "2027-08-17", lokasi: "Alun-alun Garut", tamu: "Di atas 1.000" });
    expect(t).toContain("*EVENT ORGANIZER EXCLUSIVE*");
    expect(t).toContain("*Acara*\nJenis acara: Konser & Festival\nTanggal: Selasa, 17 Agustus 2027\nLokasi: Alun-alun Garut\nJumlah tamu: Di atas 1.000 orang");
    expect(t).toContain("*Pilihan Layanan*\nPaket EO: Exclusive");
  });
  it("isian kosong atau di luar daftar ditulis belum ditentukan, tanpa harga", () => {
    const t = pesanEo({ ...dasar, paket: "Gratis", acara: "Sulap", tamu: "sejuta" });
    expect(t).toContain("Paket EO: Premium");
    for (const k of ["Jenis acara", "Tanggal", "Lokasi", "Jumlah tamu"]) expect(t).toContain(`${k}: Belum ditentukan`);
    expect(t).not.toContain("Rp");
    expect(waEoUrl(dasar)).toContain("?text=");
  });
});
