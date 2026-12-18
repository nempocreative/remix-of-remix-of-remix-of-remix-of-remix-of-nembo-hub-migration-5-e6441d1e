import { NEMPO_CONSULT_URL } from "@/lib/contact";
import { susunPesanWa } from "@/lib/wa-message";
import { tanggalPanjang } from "@/data/family-gathering-garut";
import { pilihanTamu, rapikanLokasi } from "@/data/pesan-wedding";

/** Formulir konsultasi di halaman Event Organizer: isiannya hanya disusun menjadi pesan WhatsApp, tidak disimpan. */
export const jenisAcaraEo = ["Outing & Tour", "Corporate Event", "Konser & Festival", "Event Sekolah & Kampus", "Lomba & Turnamen", "Ulang Tahun & Private Party"] as const;
export const paketEo = ["Basic", "Premium", "Exclusive"] as const;

export type PesananEo = { paket: string; acara: string; tanggal: string; lokasi: string; tamu: string };

export function pesanEo(p: PesananEo): string {
  const paket = paketEo.find((n) => n === p.paket) ?? paketEo[1];
  const acara = jenisAcaraEo.find((a) => a === p.acara);
  const tamu = pilihanTamu.find((t) => t === p.tamu);
  return susunPesanWa({
    judul: `Event Organizer ${paket}`,
    salam: "Halo Nempo, saya ingin konsultasi Event Organizer.",
    bagian: [
      { judul: "Acara", baris: [`Jenis acara: ${acara ?? "Belum ditentukan"}`, `Tanggal: ${tanggalPanjang(p.tanggal) || "Belum ditentukan"}`, `Lokasi: ${rapikanLokasi(p.lokasi) || "Belum ditentukan"}`, `Jumlah tamu: ${tamu ? `${tamu} orang` : "Belum ditentukan"}`] },
      { judul: "Pilihan Layanan", baris: [`Paket EO: ${paket}`] },
    ],
    penutup: "Mohon info konsep, penawaran, dan ketersediaan tanggalnya. Terima kasih.",
  });
}

export const waEoUrl = (p: PesananEo) => `${NEMPO_CONSULT_URL}?text=${encodeURIComponent(pesanEo(p))}`;
