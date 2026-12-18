import { describe, expect, it } from "vitest";
import { EVENT_COLLABORATION } from "./event-collaboration";
import { bentukKerjaSamaEo, pesanEo, waEoUrl } from "./pesan-eo";

const dasar = { kerjaSama: "", acara: "", tanggal: "", lokasi: "", tamu: "" };

describe("formulir konsultasi event organizer", () => {
  it("menawarkan EO penuh dan tiga skema kolaborasi yang sama dengan halaman kolaborasi", () => {
    expect(bentukKerjaSamaEo).toEqual(["Nempo jadi EO penuh", ...EVENT_COLLABORATION.models.map((m) => `Kolaborasi ${m.title}`)]);
  });
  it("menulis acara yang diinginkan dan bentuk kerja samanya per bagian", () => {
    const t = pesanEo({ kerjaSama: "Kolaborasi Sharing", acara: "Konser & Festival", tanggal: "2027-08-17", lokasi: "Alun-alun Garut", tamu: "Di atas 1.000" });
    expect(t).toContain("*KONSULTASI EVENT ORGANIZER*");
    expect(t).toContain("*Acara*\nMau acara: Konser & Festival\nTanggal: Selasa, 17 Agustus 2027\nLokasi: Alun-alun Garut\nJumlah tamu: Di atas 1.000 orang");
    expect(t).toContain("*Bentuk Kerja Sama*\nKolaborasi Sharing");
  });
  it("isian kosong atau di luar daftar ditulis belum ditentukan, tanpa harga", () => {
    const t = pesanEo({ ...dasar, kerjaSama: "Gratis", acara: "Sulap", tamu: "sejuta" });
    expect(t).toContain("*Bentuk Kerja Sama*\nBelum tahu, mohon saran");
    for (const k of ["Mau acara", "Tanggal", "Lokasi", "Jumlah tamu"]) expect(t).toContain(`${k}: Belum ditentukan`);
    expect(t).not.toContain("Rp");
    expect(waEoUrl(dasar)).toContain("?text=");
  });
});
