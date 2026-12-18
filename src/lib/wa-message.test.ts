import { describe, expect, it } from "vitest";
import { susunPesanWa } from "./wa-message";

describe("susunan pesan WhatsApp formulir", () => {
  it("judul tebal, salam, bagian berjudul tebal dipisah baris kosong, lalu penutup", () => {
    const pesan = susunPesanWa({
      judul: "Donasi bibit",
      salam: "Halo, saya mau donasi.",
      bagian: [
        { judul: "Donatur", baris: ["Atas nama: Asep", "Nomor WhatsApp: 0857"] },
        { judul: "Bibit", baris: ["Bibit: Mahoni"] },
      ],
      penutup: "Terima kasih!",
    });
    expect(pesan).toBe(
      "*DONASI BIBIT*\nHalo, saya mau donasi.\n\n*Donatur*\nAtas nama: Asep\nNomor WhatsApp: 0857\n\n*Bibit*\nBibit: Mahoni\n\nTerima kasih!",
    );
  });

  it("isian kosong dan bagian tanpa isi tidak ikut tampil", () => {
    const pesan = susunPesanWa({
      judul: "Tes",
      salam: "Halo.",
      bagian: [
        { judul: "Data", baris: ["Nama: Asep", "", false, undefined] },
        { judul: "Catatan", baris: [""] },
      ],
    });
    expect(pesan).toBe("*TES*\nHalo.\n\n*Data*\nNama: Asep");
  });
});
