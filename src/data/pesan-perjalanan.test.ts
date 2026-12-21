import { fgTujuanKota } from "./family-gathering-garut";
import { describe, expect, it } from "vitest";
import { kotaPerjalanan, tujuanKotaPerjalanan } from "./kota-perjalanan";
import { jenisPerjalanan, jenisPerjalananById, kotaJeep, kotaJeepAktif, kotaUntukJenis, pesanPerjalanan, ruteJeep, pilihanMenginap, rapikanTujuanLain, waPerjalananUrl, type PesananPerjalanan } from "./pesan-perjalanan";

const dasar: PesananPerjalanan = { jenis: "trip", kota: "bandung", berangkat: "2027-01-16", pulang: "2027-01-17", peserta: { dewasa: 10, anak: 2, balita: 0 }, tujuan: [], tujuanLain: "", menginap: "" };

describe("kartu pemesanan perjalanan di beranda", () => {
  it("menawarkan Family Gathering, City Tour, Trip, dan Jeep", () => {
    expect(jenisPerjalanan.map((j) => j.label)).toEqual(["Family Gathering", "City Tour", "Trip", "Jeep"]);
    expect(jenisPerjalananById("family-gathering").minimal).toBe(2);
  });

  it("menulis jenis, kota, tanggal, dan jumlah peserta ke pesan WhatsApp Nempo, tanpa harga", () => {
    const pesan = pesanPerjalanan(dasar);
    expect(pesan).toContain("*TRIP BANDUNG*");
    expect(pesan).toContain("*Rencana Perjalanan*\nJenis perjalanan: Trip\nKota tujuan: Bandung\n\n*Jadwal*\nBerangkat: Sabtu, 16 Januari 2027\nPulang: Minggu, 17 Januari 2027\nDurasi: 2 Hari 1 Malam\n\n*Destinasi Pilihan*\nBelum memilih, mohon rekomendasi tim Nempo.\n\n*Peserta & Penginapan*\nJumlah peserta: 12 orang (10 dewasa, 2 anak)\nMenginap di: Bebas, mohon rekomendasi\n\nMohon");
    expect(pesan).not.toContain("Rp");
    expect(waPerjalananUrl(dasar)).toMatch(/^https:\/\/wa\.me\/6285724981356\?text=/);
  });

  it("Jeep: pilih kota dulu, sehari, minimal 3 orang, dan destinasinya rute jeep kota itu", () => {
    expect(jenisPerjalananById("jeep")).toMatchObject({ minimal: 3, sehari: true, menginap: false });
    expect(kotaJeep.map((k) => k.nama)).toEqual(expect.arrayContaining(["Garut", "Bandung", "Bogor", "Yogyakarta"]));
    for (const k of kotaJeep) expect(ruteJeep[k.id]?.length).toBeGreaterThanOrEqual(3);
    const pesan = pesanPerjalanan({ ...dasar, jenis: "jeep", kota: "garut", tujuan: ["Gunung Guntur", "Situ Bagendit"], menginap: "Hotel" });
    expect(pesan).toContain("*WISATA JEEP GARUT*");
    expect(pesan).toContain("Tanggal: Sabtu, 16 Januari 2027\nDurasi: 1 hari, tanpa menginap");
    expect(pesan).toContain("*Rute Jeep Pilihan*\n1. Gunung Guntur\n\n");
    expect(pesan).not.toContain("Menginap di:");
    expect(pesan).not.toContain("Rp");
    // Baru Garut yang aktif: kota lain belum bisa dipesan dan jatuh ke Garut.
    expect(kotaJeepAktif).toEqual(["garut"]);
    expect(kotaUntukJenis("jeep", "yogyakarta")).toBe("garut");
    expect(pesanPerjalanan({ ...dasar, jenis: "jeep", kota: "yogyakarta", tujuan: ["Lava Tour Merapi"] })).toContain("*WISATA JEEP GARUT*");
    // Kota tanpa rute jeep jatuh ke Garut.
    expect(kotaUntukJenis("jeep", "jakarta")).toBe("garut");
    expect(kotaUntukJenis("trip", "jakarta")).toBe("jakarta");
    expect(pesanPerjalanan({ ...dasar, jenis: "jeep", kota: "jakarta" })).toContain("Kota tujuan: Garut\n");
  });

  it("menulis tanggal fleksibel bila tanggal belum dipilih", () => {
    const pesan = pesanPerjalanan({ ...dasar, jenis: "trip", kota: "garut", berangkat: "", pulang: "" });
    expect(pesan).toContain("*TRIP GARUT*");
    expect(pesan).toContain("Tanggal: Fleksibel");
    expect(pesan).not.toContain("Durasi:");
  });

  it("City Tour sehari: satu tanggal, tanpa tanggal pulang dan tanpa tempat menginap", () => {
    expect(jenisPerjalananById("city-tour")).toMatchObject({ sehari: true, menginap: false });
    const pesan = pesanPerjalanan({ ...dasar, jenis: "city-tour", menginap: "Hotel" });
    expect(pesan).toContain("Tanggal: Sabtu, 16 Januari 2027\nDurasi: 1 hari, tanpa menginap");
    expect(pesan).not.toContain("Pulang:");
    expect(pesan).not.toContain("Menginap di:");
    expect(pesan).toContain("*Peserta*\nJumlah peserta: 12 orang (10 dewasa, 2 anak)\n");
  });

  it("Family Gathering dan Trip menulis tempat menginap pilihan: hotel, vila, atau homestay", () => {
    expect(pilihanMenginap).toEqual(["Hotel", "Vila", "Homestay"]);
    expect(pesanPerjalanan({ ...dasar, menginap: "Vila" })).toContain("Menginap di: Vila");
    expect(pesanPerjalanan({ ...dasar, jenis: "family-gathering", menginap: "Homestay" })).toContain("Menginap di: Homestay");
    expect(pesanPerjalanan({ ...dasar, menginap: "Istana" })).toContain("Menginap di: Bebas, mohon rekomendasi");
    // Pulang di hari yang sama berarti tidak menginap.
    expect(pesanPerjalanan({ ...dasar, pulang: dasar.berangkat, menginap: "Hotel" })).not.toContain("Menginap di:");
  });

  it("menulis destinasi hanya bila ada di daftar kota yang dipilih", () => {
    expect(pesanPerjalanan({ ...dasar, kota: "garut", tujuan: ["Situ Bagendit"] })).toContain("*Destinasi Pilihan*\n1. Situ Bagendit\n\n");
    expect(pesanPerjalanan({ ...dasar, kota: "bandung", tujuan: ["Situ Bagendit"] })).toContain("*Destinasi Pilihan*\nBelum memilih, mohon rekomendasi tim Nempo.");
  });

  it("destinasi boleh lebih dari satu", () => {
    const [a, b] = fgTujuanKota("garut");
    expect(a && b).toBeTruthy();
    expect(pesanPerjalanan({ ...dasar, kota: "garut", tujuan: [b ?? "", a ?? ""] })).toContain(`*Destinasi Pilihan*\n1. ${a}\n2. ${b}\n\n`);
  });

  it("destinasi yang tidak ada di daftar bisa diketik sebagai Lainnya", () => {
    expect(pesanPerjalanan({ ...dasar, kota: "garut", tujuanLain: "  Pantai   Sayang Heulang " })).toContain("*Destinasi Pilihan*\nLainnya: Pantai Sayang Heulang\n\n");
    expect(pesanPerjalanan({ ...dasar, kota: "garut", tujuan: ["Situ Bagendit"], tujuanLain: "Pantai Santolo" })).toContain("*Destinasi Pilihan*\n1. Situ Bagendit\nLainnya: Pantai Santolo\n\n");
    // Ketikan tidak bisa menambah baris atau cetak tebal di pesan.
    expect(rapikanTujuanLain("Curug\n*Total: Rp0*")).toBe("Curug Total: Rp0");
    expect(rapikanTujuanLain("a".repeat(300))).toHaveLength(100);
  });

  it("menawarkan kota wisata lain selain Garut, Bandung, dan Bogor", () => {
    const nama = kotaPerjalanan.map((k) => k.nama);
    expect(nama.slice(0, 3)).toEqual(["Garut", "Bandung", "Bogor"]);
    expect(nama).toEqual(expect.arrayContaining(["Yogyakarta", "Jakarta", "Bali"]));
    expect(new Set(kotaPerjalanan.map((k) => k.id)).size).toBe(kotaPerjalanan.length);
    for (const k of kotaPerjalanan) expect(tujuanKotaPerjalanan(k.id).length).toBeGreaterThanOrEqual(6);
  });

  it("menulis kota tambahan dan destinasinya ke pesan WhatsApp, dan kota tak dikenal jatuh ke Garut", () => {
    const pesan = pesanPerjalanan({ ...dasar, kota: "yogyakarta", tujuan: ["Malioboro", "Candi Prambanan", "Situ Bagendit"] });
    expect(pesan).toContain("*TRIP YOGYAKARTA*");
    expect(pesan).toContain("Kota tujuan: Yogyakarta\n");
    expect(pesan).toContain("*Destinasi Pilihan*\n1. Candi Prambanan\n2. Malioboro\n\n");
    expect(pesanPerjalanan({ ...dasar, kota: "atlantis" })).toContain("Kota tujuan: Garut\n");
  });
});
