import { NEMPO_CONSULT_URL } from "@/lib/contact";
import { susunPesanWa } from "@/lib/wa-message";
import { tanggalPanjang } from "@/data/family-gathering-garut";
import { pilihanTamu, rapikanLokasi } from "@/data/pesan-wedding";

/** Formulir konsultasi di halaman Event Organizer: isiannya hanya disusun menjadi pesan WhatsApp, tidak disimpan. */
export const jenisAcaraEo = ["Outing & Tour", "Corporate Event", "Konser & Festival", "Event Sekolah & Kampus", "Lomba & Turnamen", "Ulang Tahun & Private Party"] as const;
/** Bentuk kerja sama: Nempo sebagai EO penuh, atau tiga skema kolaborasi tempat yang sama dengan halaman Kolaborasi Acara. */
export const bentukKerjaSamaEo = ["Nempo jadi EO penuh", "Kolaborasi Fee Talent", "Kolaborasi Sharing", "Kolaborasi Tiket"] as const;

export type PesananEo = { kerjaSama: string; acara: string; tanggal: string; lokasi: string; tamu: string };

export function pesanEo(p: PesananEo): string {
  const kerjaSama = bentukKerjaSamaEo.find((k) => k === p.kerjaSama);
  const acara = jenisAcaraEo.find((a) => a === p.acara);
  const tamu = pilihanTamu.find((t) => t === p.tamu);
  return susunPesanWa({
    judul: "Konsultasi Event Organizer",
    salam: "Halo Nempo, saya ingin konsultasi Event Organizer.",
    bagian: [
      { judul: "Acara", baris: [`Mau acara: ${acara ?? "Belum ditentukan"}`, `Tanggal: ${tanggalPanjang(p.tanggal) || "Belum ditentukan"}`, `Lokasi: ${rapikanLokasi(p.lokasi) || "Belum ditentukan"}`, `Jumlah tamu: ${tamu ? `${tamu} orang` : "Belum ditentukan"}`] },
      { judul: "Bentuk Kerja Sama", baris: [kerjaSama ?? "Belum tahu, mohon saran"] },
    ],
    penutup: "Mohon info konsep, penawaran, dan ketersediaan tanggalnya. Terima kasih.",
  });
}

export const waEoUrl = (p: PesananEo) => `${NEMPO_CONSULT_URL}?text=${encodeURIComponent(pesanEo(p))}`;
