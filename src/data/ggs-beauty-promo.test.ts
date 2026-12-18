import { describe, expect, it } from "vitest";
import {
  GGS_KATEGORI,
  GGS_PROMO_SYARAT,
  hargaNormalGgs,
  hargaPromoGgs,
  hargaPromoGgsTeks,
  kategoriStudioGgs,
  itemPesananGgs,
  kunciTreatmentGgs,
  pesanKeranjangGgs,
  totalGgs,
  pesanPromoGgs,
  promoGgsAktif,
  studioKategoriGgs,
  waKeranjangGgsUrl,
  waPromoGgsUrl,
} from "./ggs-beauty-promo";

const cari = (kategori: string, nama: string) => {
  for (const k of GGS_KATEGORI.find((x) => x.id === kategori)?.kelompok ?? []) {
    const t = k.items.find((i) => i.nama === nama);
    if (t) return { t, kelompok: k.judul };
  }
  throw new Error(`${nama} tidak ada`);
};

describe("promo GGS Beauty", () => {
  it("memberi harga promo 30% seperti daftar harga GGS", () => {
    expect(hargaPromoGgs(50000)).toBe(35000);
    expect(hargaPromoGgs(25000)).toBe(17500);
    expect(hargaPromoGgsTeks(cari("body", "Waxing kaki").t)).toBe("Rp91.000");
    expect(hargaPromoGgsTeks(cari("nail", "Press On Nail").t)).toBe("Rp35.000 – Rp70.000");
    expect(hargaPromoGgsTeks(cari("massage", "Pijat urut tradisional khusus pria").t)).toBe("Mulai Rp70.000");
  });

  it("membiarkan treatment yang tidak diskon di harga normal", () => {
    const motif = cari("nail", "Motif").t;
    expect(hargaPromoGgsTeks(motif)).toBeNull();
    expect(hargaNormalGgs(motif)).toBe("Rp5.000 – Rp10.000");
    const hair = GGS_KATEGORI.find((x) => x.id === "hair")?.kelompok.flatMap((k) => k.items) ?? [];
    expect(hair).toHaveLength(15);
    expect(hair.every((t) => !t.promo)).toBe(true);
    expect(hargaPromoGgsTeks(cari("anak", "Potong rambut").t)).toBeNull();
    expect(hargaPromoGgsTeks(cari("barber-styling", "Paket G (Ganteng)").t)).toBeNull();
  });

  it("berlaku sampai akhir 31 Desember 2026 WIB", () => {
    expect(promoGgsAktif(new Date("2026-12-31T16:59:59Z"))).toBe(true);
    expect(promoGgsAktif(new Date("2026-12-31T17:00:00Z"))).toBe(false);
  });

  const form = { nama: "Sinta", whatsapp: "0812 3456 7890", jenisKelamin: "Perempuan", status: "Mahasiswa", tanggal: "2026-12-20", jam: "14:00", catatan: "Datang berdua" } as const;

  it("mengirim pesanan treatment salon ke nomor GGS Beauty dengan kode GGSXNEMPO", () => {
    const { t, kelompok } = cari("body", "Waxing kaki");
    expect(studioKategoriGgs("body")).toBe("beauty");
    expect(waPromoGgsUrl(t, kelompok, "beauty", form).startsWith("https://wa.me/6282342777723?text=")).toBe(true);
    const pesan = pesanPromoGgs(t, kelompok, "beauty", form);
    expect(pesan).toContain("*Promo*\nKode promo: GGSXNEMPO");
    expect(pesan).toContain("Nama: Sinta");
    expect(pesan).toContain("Tanggal: Minggu, 20 Desember 2026");
    expect(pesan).toContain("Jam: 14.00 WIB");
    expect(pesan).toContain("Treatment: Waxing kaki");
    expect(pesan).toContain("Harga promo: Rp91.000 (diskon 30%)");
  });

  it("mengirim pesanan barber ke nomor GGS Barber dengan kode GGSXNEMPO", () => {
    const { t, kelompok } = cari("barber-styling", "Perming");
    expect(studioKategoriGgs("barber-styling")).toBe("barber");
    const url = waPromoGgsUrl(t, kelompok, "barber", form);
    expect(url.startsWith("https://wa.me/6281333359200?text=")).toBe(true);
    expect(decodeURIComponent(url)).toContain("GGSXNEMPO");
  });

  it("memisahkan kategori cowok (Barber) dan cewek (Beauty)", () => {
    expect(kategoriStudioGgs("barber").map((k) => k.id)).toEqual(["barber-cut", "barber-styling"]);
    expect(kategoriStudioGgs("beauty").map((k) => k.id)).toEqual(["nail", "hair", "colour", "treatment", "massage", "body", "paket", "anak"]);
  });

  it("tidak meminta nomor induk pelajar atau mahasiswa", () => {
    const { t, kelompok } = cari("body", "Waxing kaki");
    const dasar = { nama: "Sinta", whatsapp: "081234567890", jenisKelamin: "Perempuan", tanggal: "2026-12-20", jam: "14:00" } as const;
    for (const status of ["Pelajar", "Mahasiswa"] as const) {
      const pesan = pesanPromoGgs(t, kelompok, "beauty", { ...dasar, status });
      expect(pesan).toContain(`Status: ${status}\nTanggal:`);
      expect(pesan).not.toMatch(/Nomor Induk|Nomor Identitas/);
    }
  });

  it("menyusun pesan WhatsApp dalam urutan baku, satu data per baris", () => {
    const { t, kelompok } = cari("body", "Waxing kaki");
    expect(pesanPromoGgs(t, kelompok, "beauty", { nama: "  Sinta  Dewi ", whatsapp: " 0812 3456  7890 ", jenisKelamin: "Perempuan", status: "Mahasiswa", tanggal: "2026-12-20", jam: "14:00", catatan: "Datang\nberdua" })).toBe(
      [
        "*RESERVASI GGS BEAUTY*",
        "Halo GGS Beauty, saya ingin reservasi dengan promo dari Nempo.id.",
        "",
        "*Data Pemesan*",
        "Nama: Sinta Dewi",
        "No. WhatsApp: 0812 3456 7890",
        "Jenis kelamin: Perempuan",
        "Status: Mahasiswa",
        "Tanggal: Minggu, 20 Desember 2026",
        "Jam: 14.00 WIB",
        "Keterangan lain: Datang berdua",
        "",
        "*Treatment*",
        "Treatment: Waxing kaki",
        "Kategori: Body Treatment",
        "Harga normal: Rp130.000",
        "Harga promo: Rp91.000 (diskon 30%)",
        "",
        "*Total*",
        "Jumlah treatment: 1",
        "Total harga normal: Rp130.000",
        "Hemat: Rp39.000",
        "Perkiraan total bayar: Rp91.000",
        "Catatan: Total di atas masih perkiraan. Total akhir akan disesuaikan dan dikonfirmasi oleh admin kasir GGS sebelum pembayaran.",
        "",
        "*Promo*",
        "Kode promo: GGSXNEMPO",
        "Sumber: Nempo.id",
        "",
        "*Pembayaran*",
        "Bank: BCA",
        "No. Rekening: 1483026009",
        "Atas Nama: IMEL AMELIA",
        "",
        "Mohon konfirmasi jadwal dan total akhirnya. Bukti transfer saya kirim setelah dikonfirmasi. Terima kasih.",
      ].join("\n"),
    );
  });

  it("menggabungkan beberapa treatment satu studio dalam satu pesan berkode promo", () => {
    const items = [cari("body", "Waxing kaki"), cari("nail", "Motif")];
    const pesan = pesanKeranjangGgs("beauty", items, form);
    expect(pesan).toContain("*Treatment 1*\nTreatment: Waxing kaki");
    expect(pesan).toContain("*Treatment 2*\nTreatment: Motif");
    expect(pesan).toContain("Harga promo: tidak termasuk promo");
    expect(pesan).toContain("Kode promo: GGSXNEMPO");
    expect(waKeranjangGgsUrl("beauty", items, form).startsWith("https://wa.me/6282342777723?text=")).toBe(true);
  });

  it("menjumlahkan total pesanan: promo 30% untuk yang ikut promo, harga normal untuk yang tidak", () => {
    // Waxing kaki 130.000 -> 91.000 (promo), Potong rambut 50.000 (tidak promo)
    expect(totalGgs([cari("body", "Waxing kaki"), cari("hair", "Potong rambut")])).toEqual({ normal: "Rp180.000", hemat: "Rp39.000", bayar: "Rp141.000" });
    // Press On Nail berharga rentang: tidak ada total, admin yang menjumlahkan
    const rentang = [cari("body", "Waxing kaki"), cari("nail", "Press On Nail")];
    expect(totalGgs(rentang)).toBeNull();
    expect(totalGgs([cari("massage", "Pijat urut tradisional khusus pria")])).toBeNull();
    const pesan = pesanKeranjangGgs("beauty", rentang, form);
    expect(pesan).toContain("*Total*\nJumlah treatment: 2\nTotal: Harga akan ditotalkan oleh admin kasir GGS.");
    expect(pesan).not.toContain("Perkiraan total bayar");
    expect(totalGgs([cari("hair", "Potong rambut")])?.hemat).toBeNull();
  });

  it("mengenali treatment di halaman Pesanan dan studio tujuannya", () => {
    expect(itemPesananGgs(kunciTreatmentGgs("barber-styling", "Hair Styling", "Perming"))?.studio).toBe("barber");
    expect(itemPesananGgs(kunciTreatmentGgs("body", "Body Treatment", "Waxing kaki"))?.studio).toBe("beauty");
    expect(itemPesananGgs("body|Body Treatment|Tidak ada")).toBeNull();
  });
});

describe("susunan tab cewek GGS", () => {
  const judul = (id: string) => GGS_KATEGORI.find((k) => k.id === id)?.kelompok.map((k) => k.judul);
  it("menaruh semua colouring di tab Colouring", () => {
    expect(judul("colour")).toEqual(["Colouring Full Warna · No Bleaching", "Colouring Full Warna · Bleaching", "Colouring Highlight"]);
  });
  it("menaruh creambath di tab Hair Treatment", () => {
    expect(judul("treatment")).toEqual(["Hair Treatment", "Creambath", "Keratin Treatment", "Keratin Smoothing"]);
  });
});

describe("Bundling Package dan treatment anak GGS", () => {
  const judul = (id: string) => GGS_KATEGORI.find((k) => k.id === id)?.kelompok.map((k) => k.judul);
  it("berada di tab terpisah", () => {
    expect(judul("paket")).toEqual(["Bundling Package"]);
    expect(judul("anak")).toEqual(["Khusus Treatment Anak"]);
  });
  it("syarat promo tidak menyebut bayar di muka", () => {
    expect(GGS_PROMO_SYARAT.join(" ").toLowerCase()).not.toMatch(/bayar|di ?muka/);
  });
});
