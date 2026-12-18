import { NEMPO_CONSULT_URL } from "@/lib/contact";
import { susunPesanWa } from "@/lib/wa-message";
import { familyGathering, fgKota, fgLama, tanggalPanjang, type FgKota } from "./family-gathering-garut";

/** Jenis perjalanan yang bisa dipesan langsung dari kartu di beranda. */
export const jenisPerjalanan = [
  { id: "family-gathering", label: "Family Gathering", ket: "Kumpul keluarga besar, kantor, atau komunitas.", minimal: familyGathering.minimalPeserta },
  { id: "city-tour", label: "City Tour", ket: "Keliling kota dan tempat wisatanya.", minimal: 1 },
  { id: "trip", label: "Trip", ket: "Liburan santai bareng teman atau keluarga.", minimal: 1 },
] as const;
export type JenisPerjalanan = (typeof jenisPerjalanan)[number];

export type PesananPerjalanan = { jenis: JenisPerjalanan["id"]; kota: FgKota["id"]; berangkat: string; pulang: string; peserta: number };

export const jenisPerjalananById = (id: string): JenisPerjalanan => jenisPerjalanan.find((j) => j.id === id) ?? jenisPerjalanan[0];
export const jumlahPeserta = (n: number) => (Number.isFinite(n) && n > 0 ? Math.min(1000, Math.floor(n)) : 0);

/** Pesan WhatsApp dari kartu pemesanan beranda; tanpa harga, tanggal kosong ditulis fleksibel. */
export function pesanPerjalanan(p: PesananPerjalanan): string {
  const jenis = jenisPerjalananById(p.jenis);
  const kota = fgKota(p.kota);
  const lama = fgLama(p.berangkat, p.pulang);
  return susunPesanWa({
    judul: `${jenis.label} ${kota.nama}`,
    salam: `Halo Nempo, saya ingin pesan ${jenis.label} ke ${kota.nama}.`,
    bagian: [
      {
        judul: "Rencana Perjalanan",
        baris: [
          `Jenis perjalanan: ${jenis.label}`,
          `Kota tujuan: ${kota.nama}`,
          ...(lama
            ? [`Berangkat: ${tanggalPanjang(p.berangkat)}`, `Pulang: ${tanggalPanjang(lama.hari > 1 ? p.pulang : p.berangkat)}`, `Durasi: ${lama.label}`]
            : ["Tanggal: Fleksibel"]),
          `Jumlah peserta: ${jumlahPeserta(p.peserta)} orang`,
        ],
      },
    ],
    penutup: "Mohon rekomendasi tujuan, susunan acara, dan penawaran harganya. Terima kasih.",
  });
}

export const waPerjalananUrl = (p: PesananPerjalanan) => `${NEMPO_CONSULT_URL}?text=${encodeURIComponent(pesanPerjalanan(p))}`;
