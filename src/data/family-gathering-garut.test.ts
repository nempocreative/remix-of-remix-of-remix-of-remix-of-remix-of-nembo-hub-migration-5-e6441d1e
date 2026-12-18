import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { familyGathering, fgBerangkatSetelahPulang, fgItinerary, fgLama, fgPulangSetelahBerangkat, fgTeksPeserta, fgTotalPeserta, fgTujuanKota, pesanFamilyGathering, waFamilyGatheringUrl, type FgPesanan } from "./family-gathering-garut";
import { mainNavItems } from "./main-nav-items";

const dasar: FgPesanan = { nama: " Bu Rina ", jenis: "perusahaan", instansi: " PT Maju Bersama ", kota: "garut", berangkat: "2027-01-16", pulang: "2027-01-17", peserta: { dewasa: 40, anak: 0, balita: 0 }, jemput: "Bandung", tujuan: [], kegiatan: [], tujuanLain: "", catatan: "" };

describe("paket Family Gathering City Tour", () => {
  it("memberi pilihan tujuan tanpa nama kembar di tiga kota", () => {
    expect(familyGathering.kota.map((k) => k.nama)).toEqual(["Garut", "Bandung", "Bogor"]);
    for (const k of familyGathering.kota) {
      const semua = fgTujuanKota(k.id);
      expect(new Set(semua).size).toBe(semua.length);
      expect(semua.length).toBeGreaterThanOrEqual(8);
    }
  });

  it("menulis tujuan yang dipilih pelanggan ke pesan WhatsApp, urut seperti di halaman", () => {
    const pesan = pesanFamilyGathering({ ...dasar, tujuan: ["Sentra Kulit Sukaregang", "Situ Bagendit", "Bukan di daftar"], kegiatan: ["Malam keakraban"], tujuanLain: "Pantai Santolo" });
    expect(pesan).toContain("*FAMILY GATHERING GARUT CITY TOUR*");
    expect(pesan).toContain("*Data Rombongan*\nJenis rombongan: Perusahaan\nNama perusahaan: PT Maju Bersama\nPenanggung jawab: Bu Rina\n\n*Rencana Perjalanan*\nKota tujuan: Garut\nBerangkat: Sabtu, 16 Januari 2027\nPulang: Minggu, 17 Januari 2027\nDurasi: 2 Hari 1 Malam\nJumlah peserta: 40 orang\nTitik jemput: Bandung");
    expect(pesan).toContain("*Tujuan Pilihan*\n1. Situ Bagendit\n2. Sentra Kulit Sukaregang\nTujuan lain: Pantai Santolo");
    expect(pesan).not.toContain("Bukan di daftar");
    expect(pesan).toContain("*Kegiatan Tambahan*\n- Malam keakraban");
  });

  it("meminta rekomendasi bila belum ada tujuan dipilih, dan tidak menyebut harga", () => {
    const pesan = pesanFamilyGathering({ ...dasar, pulang: "" });
    expect(pesan).toContain("Belum memilih, mohon rekomendasi tim Nempo.");
    expect(pesan).toContain("Berangkat: Sabtu, 16 Januari 2027\nPulang: Sabtu, 16 Januari 2027\nDurasi: 1 Hari\n");
    expect(pesan).not.toContain("Rp");
    expect(pesan).not.toContain("*Kegiatan Tambahan*");
    expect(waFamilyGatheringUrl(dasar)).toMatch(/^https:\/\/wa\.me\/6285724981356\?text=/);
  });

  it("menghitung lama perjalanan dari tanggal berangkat sampai pulang", () => {
    expect(fgLama("2027-01-16", "2027-01-16")?.label).toBe("1 Hari");
    expect(fgLama("2027-01-16", "2027-01-17")?.label).toBe("2 Hari 1 Malam");
    expect(fgLama("2027-01-30", "2027-02-01")?.label).toBe("3 Hari 2 Malam");
    expect(fgLama("2027-01-16", "")?.label).toBe("1 Hari");
    expect(fgLama("2027-01-16", "2027-01-10")?.label).toBe("1 Hari");
    expect(fgLama("", "2027-01-17")).toBeNull();
    expect(fgItinerary(1).map((h) => h.hari)).toEqual(["Hari itu"]);
    expect(fgItinerary(3).map((h) => h.hari)).toEqual(["Hari pertama", "Hari ke-2", "Hari terakhir"]);
    const fleksibel = pesanFamilyGathering({ ...dasar, berangkat: "", pulang: "" });
    expect(fleksibel).toContain("Tanggal: Fleksibel");
    expect(fleksibel).not.toContain("Durasi:");
  });

  it("tanggal pulang tidak hilang saat tanggal berangkat diketik ulang", () => {
    expect(fgPulangSetelahBerangkat("", "2027-01-18")).toBe("2027-01-18");
    expect(fgPulangSetelahBerangkat("2027-01-17", "2027-01-18")).toBe("2027-01-18");
    expect(fgPulangSetelahBerangkat("2027-01-25", "2027-01-18")).toBe("2027-01-25");
    expect(fgPulangSetelahBerangkat("2027-01-16", "")).toBe("2027-01-16");
  });

  it("tanggal pulang bisa diisi kapan saja dan tanggal berangkat menyesuaikan", () => {
    expect(fgBerangkatSetelahPulang("2027-01-18", "")).toBe("2027-01-18");
    expect(fgBerangkatSetelahPulang("2027-01-18", "2027-01-16")).toBe("2027-01-16");
    expect(fgBerangkatSetelahPulang("2027-01-10", "2027-01-16")).toBe("2027-01-10");
    expect(fgBerangkatSetelahPulang("", "2027-01-16")).toBe("2027-01-16");
  });

  it("menulis rombongan atas nama perusahaan, sekolah, komunitas, atau keluarga", () => {
    expect(familyGathering.rombongan.map((r) => r.label)).toEqual(["Perusahaan", "Sekolah / Kampus", "Komunitas / Grup", "Keluarga Besar"]);
    expect(pesanFamilyGathering({ ...dasar, jenis: "sekolah", instansi: "SMAN 1 Garut" })).toContain("Jenis rombongan: Sekolah / Kampus\nNama sekolah atau kampus: SMAN 1 Garut\nPenanggung jawab: Bu Rina");
    expect(pesanFamilyGathering({ ...dasar, jenis: "komunitas", instansi: "Komunitas Sepeda" })).toContain("Nama komunitas atau grup: Komunitas Sepeda");
    expect(pesanFamilyGathering({ ...dasar, jenis: "keluarga", instansi: "" })).toContain("Jenis rombongan: Keluarga Besar\nPenanggung jawab: Bu Rina");
  });

  it("merinci jumlah peserta: dewasa, anak, dan balita", () => {
    expect(fgTeksPeserta({ dewasa: 40, anak: 0, balita: 0 })).toBe("40 orang");
    expect(fgTeksPeserta({ dewasa: 40, anak: 4, balita: 1 })).toBe("45 orang (40 dewasa, 4 anak, 1 balita)");
    expect(fgTeksPeserta({ dewasa: 30, anak: 5, balita: 0 })).toBe("35 orang (30 dewasa, 5 anak)");
    expect(fgTotalPeserta({ dewasa: 2.9, anak: -3, balita: Number.NaN })).toBe(2);
    expect(pesanFamilyGathering({ ...dasar, peserta: { dewasa: 40, anak: 4, balita: 1 } })).toContain("Jumlah peserta: 45 orang (40 dewasa, 4 anak, 1 balita)\n");
  });

  it("Garut punya paling banyak pilihan tempat, termasuk pantai selatan", () => {
    const garut = fgTujuanKota("garut");
    expect(garut.length).toBeGreaterThanOrEqual(30);
    expect(garut).toEqual(expect.arrayContaining(["Pantai Santolo", "Kawah Papandayan", "Curug Orok", "Situ Bagendit"]));
  });

  it("Bandung punya banyak pilihan tempat dari kota sampai Ciwidey", () => {
    const bdg = fgTujuanKota("bandung");
    expect(bdg.length).toBeGreaterThanOrEqual(30);
    expect(bdg).toEqual(expect.arrayContaining(["Gedung Sate", "Tangkuban Perahu", "Situ Patenggang", "Tebing Keraton"]));
  });

  it("Bogor punya banyak pilihan tempat dari kota, Puncak, sampai Sentul", () => {
    const bgr = fgTujuanKota("bogor");
    expect(bgr.length).toBeGreaterThanOrEqual(30);
    expect(bgr).toEqual(expect.arrayContaining(["Kebun Raya Bogor", "Telaga Warna", "Curug Bidadari", "Taman Safari Bogor"]));
  });

  it("setiap kota menawarkan Fun Game, Company Building, Gala Dinner, dan Entertainment", () => {
    const empat = ["Fun Game", "Company Building", "Gala Dinner", "Entertainment"];
    for (const k of familyGathering.kota) expect(k.kegiatan).toEqual(expect.arrayContaining(empat));
    const pesan = pesanFamilyGathering({ ...dasar, kota: "bogor", kegiatan: empat });
    expect(pesan).toContain("*Kegiatan Tambahan*\n- Fun Game\n- Company Building\n- Gala Dinner\n- Entertainment");
  });

  it("hanya menulis tujuan dari kota yang dipilih: Garut, Bandung, atau Bogor", () => {
    const pesan = pesanFamilyGathering({ ...dasar, kota: "bandung", tujuan: ["Situ Bagendit", "Gedung Sate", "Jalan Braga"], kegiatan: ["Wisata Jeep Gunung Guntur"] });
    expect(pesan).toContain("*FAMILY GATHERING BANDUNG CITY TOUR*");
    expect(pesan).toContain("Kota tujuan: Bandung");
    expect(pesan).toContain("*Tujuan Pilihan*\n1. Gedung Sate\n2. Jalan Braga");
    expect(pesan).not.toContain("Situ Bagendit");
    expect(pesan).not.toContain("Jeep");
    expect(pesanFamilyGathering({ ...dasar, kota: "bogor", tujuan: ["Kebun Raya Bogor"] })).toContain("Kota tujuan: Bogor");
  });

  it("punya menu sendiri di kotak menu beranda yang membuka halamannya", () => {
    expect(mainNavItems.find((i) => i.id === "family-gathering")?.href).toBe("/family-gathering");
    expect(readFileSync("src/nempo-app.tsx", "utf8")).toContain('path="/family-gathering"');
    expect(readFileSync("src/routes/family-gathering.tsx", "utf8")).toContain('createFileRoute("/family-gathering")');
  });
});
