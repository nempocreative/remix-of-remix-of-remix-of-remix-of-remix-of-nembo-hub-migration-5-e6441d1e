import { describe, expect, it } from "vitest";
import { jenisPerjalanan, jenisPerjalananById, pesanPerjalanan, waPerjalananUrl, type PesananPerjalanan } from "./pesan-perjalanan";

const dasar: PesananPerjalanan = { jenis: "city-tour", kota: "bandung", berangkat: "2027-01-16", pulang: "2027-01-17", peserta: { dewasa: 10, anak: 2, balita: 0 } };

describe("kartu pemesanan perjalanan di beranda", () => {
  it("menawarkan Family Gathering, City Tour, dan Trip", () => {
    expect(jenisPerjalanan.map((j) => j.label)).toEqual(["Family Gathering", "City Tour", "Trip"]);
    expect(jenisPerjalananById("family-gathering").minimal).toBe(2);
  });

  it("menulis jenis, kota, tanggal, dan jumlah peserta ke pesan WhatsApp Nempo, tanpa harga", () => {
    const pesan = pesanPerjalanan(dasar);
    expect(pesan).toContain("*CITY TOUR BANDUNG*");
    expect(pesan).toContain("*Rencana Perjalanan*\nJenis perjalanan: City Tour\nKota tujuan: Bandung\nBerangkat: Sabtu, 16 Januari 2027\nPulang: Minggu, 17 Januari 2027\nDurasi: 2 Hari 1 Malam\nJumlah peserta: 12 orang (10 dewasa, 2 anak)");
    expect(pesan).not.toContain("Rp");
    expect(waPerjalananUrl(dasar)).toMatch(/^https:\/\/wa\.me\/6285724981356\?text=/);
  });

  it("menulis tanggal fleksibel bila tanggal belum dipilih", () => {
    const pesan = pesanPerjalanan({ ...dasar, jenis: "trip", kota: "garut", berangkat: "", pulang: "" });
    expect(pesan).toContain("*TRIP GARUT*");
    expect(pesan).toContain("Tanggal: Fleksibel");
    expect(pesan).not.toContain("Durasi:");
  });
});
