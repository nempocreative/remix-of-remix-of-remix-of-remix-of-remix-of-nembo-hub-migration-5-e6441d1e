import { NEMPO_CONSULT_URL } from "@/lib/contact";
import { susunPesanWa } from "@/lib/wa-message";
import { tanggalPanjang } from "@/data/family-gathering-garut";
import { weddingPackages, weddingAdatOptions, weddingRupiah, weddingTotal } from "@/data/wedding-packages";

/** Formulir konsultasi di halaman Wedding Organizer: isiannya hanya disusun menjadi pesan WhatsApp, tidak disimpan. */
export const pilihanTamu = ["Di bawah 100", "100–300", "300–500", "500–1.000", "Di atas 1.000"] as const;

export type PesananWedding = { paket: string; adat: string; tanggal: string; lokasi: string; tamu: string };

/** Ketikan pengunjung dijadikan satu baris tanpa tanda format WhatsApp, maksimal 80 huruf. */
export const rapikanLokasi = (s: string) => s.replace(/[*_~`]/g, "").replace(/\s+/g, " ").trim().slice(0, 80).trim();

export const paketWedding = (nama: string) => weddingPackages.find((p) => p.name === nama) ?? weddingPackages[1];
export const adatWedding = (nama: string) => weddingAdatOptions.find((a) => a.name === nama);

/** Perkiraan biaya: paket WO ditambah tarif spesial adat bila dipilih. */
export function perkiraanWedding(p: Pick<PesananWedding, "paket" | "adat">): number {
  return weddingTotal(paketWedding(p.paket).price, adatWedding(p.adat)?.special ?? 0);
}

export function pesanWedding(p: PesananWedding): string {
  const paket = paketWedding(p.paket);
  const adat = adatWedding(p.adat);
  const lokasi = rapikanLokasi(p.lokasi);
  const tamu = pilihanTamu.find((t) => t === p.tamu);
  return susunPesanWa({
    judul: `Wedding Organizer ${paket.name}`,
    salam: "Halo Nempo, saya ingin konsultasi Wedding Organizer.",
    bagian: [
      { judul: "Acara", baris: [`Tanggal: ${tanggalPanjang(p.tanggal) || "Belum ditentukan"}`, `Lokasi: ${lokasi || "Belum ditentukan"}`, `Jumlah tamu: ${tamu ? `${tamu} orang` : "Belum ditentukan"}`] },
      { judul: "Pilihan Layanan", baris: [`Paket WO: ${paket.name} (${weddingRupiah(paket.price)})`, `Upacara adat Sunda: ${adat ? `${adat.name} (${weddingRupiah(adat.special)})` : "Tidak pakai"}`, `Perkiraan biaya: ${weddingRupiah(perkiraanWedding(p))}`] },
    ],
    penutup: "Mohon info ketersediaan tanggal dan langkah selanjutnya. Terima kasih.",
  });
}

export const waWeddingUrl = (p: PesananWedding) => `${NEMPO_CONSULT_URL}?text=${encodeURIComponent(pesanWedding(p))}`;
