import { susunPesanWa } from "@/lib/wa-message";
import { NEMPO_WA_URL } from "@/lib/contact";

export const jenisPenginapan = [
  { id: "hotel", nama: "Hotel", keterangan: "Untuk perjalanan kerja, liburan, dan kebutuhan menginap bersama rombongan." },
  { id: "villa", nama: "Villa", keterangan: "Rencanakan waktu bersama keluarga, teman, atau tim dalam satu tempat." },
  { id: "homestay", nama: "Homestay", keterangan: "Pilihan menginap untuk perjalanan santai dengan kebutuhan yang lebih sederhana." },
] as const;

export function penginapanWaUrl(jenis: string, tanggal: string, tamu: string, catatan: string) {
  const pesan = susunPesanWa({
    judul: "Konsultasi penginapan",
    salam: "Halo Nempo, saya ingin konsultasi penginapan di Garut.",
    bagian: [
      {
        judul: "Rencana menginap",
        baris: [`Jenis: ${jenis}`, `Tanggal menginap: ${tanggal || "Belum ditentukan"}`, `Jumlah tamu: ${tamu || "Belum ditentukan"}`],
      },
      { judul: "Kebutuhan", baris: [catatan.trim()] },
    ],
    penutup: "Mohon informasi pilihan tempat, fasilitas, harga, dan ketersediaannya.",
  });
  return `${NEMPO_WA_URL}?text=${encodeURIComponent(pesan)}`;
}