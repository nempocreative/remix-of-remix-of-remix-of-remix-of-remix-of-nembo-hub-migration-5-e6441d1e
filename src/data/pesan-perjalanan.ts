import { NEMPO_CONSULT_URL } from "@/lib/contact";
import { susunPesanWa } from "@/lib/wa-message";
import { familyGathering, fgLama, fgTeksPeserta, tanggalPanjang, type FgPeserta } from "./family-gathering-garut";
import { kotaPerjalananById, tujuanKotaPerjalanan } from "./kota-perjalanan";

/**
 * Jenis perjalanan yang bisa dipesan langsung dari kartu di beranda.
 * `sehari`: pulang pergi di hari yang sama, hanya satu tanggal. `menginap`: pengunjung memilih tempat menginapnya.
 */
export const jenisPerjalanan = [
  { id: "family-gathering", label: "Family Gathering", ket: "Acara rombongan keluarga besar, kantor, atau komunitas: wisata plus kegiatan bersama.", minimal: familyGathering.minimalPeserta, sehari: false, menginap: true },
  { id: "city-tour", label: "City Tour", ket: "Keliling kota dalam sehari, pulang pergi tanpa menginap.", minimal: 1, sehari: true, menginap: false },
  { id: "trip", label: "Trip", ket: "Liburan menginap bareng teman atau keluarga, bebas pilih tempat menginapnya.", minimal: 1, sehari: false, menginap: true },
] as const;
export type JenisPerjalanan = (typeof jenisPerjalanan)[number];

/** Tempat menginap yang bisa dipilih; kosong berarti minta rekomendasi. */
export const pilihanMenginap = ["Hotel", "Vila", "Homestay"] as const;

/** `kota`: id dari `kotaPerjalanan`. `tujuan`: destinasi dari daftar kota itu, boleh lebih dari satu. `tujuanLain`: destinasi yang diketik sendiri karena tidak ada di daftar. Keduanya kosong berarti minta rekomendasi. `menginap`: salah satu `pilihanMenginap` atau kosong. */
export type PesananPerjalanan = { jenis: JenisPerjalanan["id"]; kota: string; berangkat: string; pulang: string; peserta: FgPeserta; tujuan: readonly string[]; tujuanLain: string; menginap: string };

/** Destinasi ketikan pengunjung: satu baris, paling banyak 100 huruf, tanpa tanda format WhatsApp. */
export const rapikanTujuanLain = (s: string) => s.replace(/[*_~`]/g, "").replace(/\s+/g, " ").trim().slice(0, 100).trim();

/** Destinasi yang ikut tertulis: pilihan yang memang ada di daftar kota itu (urut seperti daftar), lalu ketikan "Lainnya". */
export function tujuanPerjalanan(p: Pick<PesananPerjalanan, "kota" | "tujuan" | "tujuanLain">): string[] {
  const lain = rapikanTujuanLain(p.tujuanLain);
  return [...tujuanKotaPerjalanan(p.kota).filter((n) => p.tujuan.includes(n)), ...(lain ? [`Lainnya: ${lain}`] : [])];
}

export const jenisPerjalananById = (id: string): JenisPerjalanan => jenisPerjalanan.find((j) => j.id === id) ?? jenisPerjalanan[0];

/** Pesan WhatsApp dari kartu pemesanan beranda, dibagi per bagian: rencana, jadwal, destinasi bernomor, peserta dan penginapan; tanpa harga, tanggal kosong ditulis fleksibel. */
export function pesanPerjalanan(p: PesananPerjalanan): string {
  const jenis = jenisPerjalananById(p.jenis);
  const kota = kotaPerjalananById(p.kota);
  const lama = jenis.sehari ? null : fgLama(p.berangkat, p.pulang);
  // Hanya destinasi dari daftar kota itu dan tempat menginap yang memang ada di daftar yang ikut tertulis.
  const tujuan = tujuanKotaPerjalanan(p.kota).filter((n) => p.tujuan.includes(n));
  const lain = rapikanTujuanLain(p.tujuanLain);
  const menginap = pilihanMenginap.find((m) => m === p.menginap);
  const pakaiMenginap = jenis.menginap && (!lama || lama.hari > 1);
  return susunPesanWa({
    judul: `${jenis.label} ${kota.nama}`,
    salam: `Halo Nempo, saya ingin pesan ${jenis.label} ke ${kota.nama}.`,
    bagian: [
      { judul: "Rencana Perjalanan", baris: [`Jenis perjalanan: ${jenis.label}`, `Kota tujuan: ${kota.nama}`] },
      {
        judul: "Jadwal",
        baris: jenis.sehari
          ? [`Tanggal: ${p.berangkat ? tanggalPanjang(p.berangkat) : "Fleksibel"}`, "Durasi: 1 hari, tanpa menginap"]
          : lama
            ? [`Berangkat: ${tanggalPanjang(p.berangkat)}`, `Pulang: ${tanggalPanjang(lama.hari > 1 ? p.pulang : p.berangkat)}`, `Durasi: ${lama.label}`]
            : ["Tanggal: Fleksibel"],
      },
      {
        judul: "Destinasi Pilihan",
        baris: tujuan.length || lain ? [...tujuan.map((n, i) => `${i + 1}. ${n}`), lain && `Lainnya: ${lain}`] : ["Belum memilih, mohon rekomendasi tim Nempo."],
      },
      {
        judul: pakaiMenginap ? "Peserta & Penginapan" : "Peserta",
        baris: [`Jumlah peserta: ${fgTeksPeserta(p.peserta)}`, pakaiMenginap && `Menginap di: ${menginap ?? "Bebas, mohon rekomendasi"}`],
      },
    ],
    penutup: "Mohon rekomendasi tujuan, susunan acara, dan penawaran harganya. Terima kasih.",
  });
}

export const waPerjalananUrl = (p: PesananPerjalanan) => `${NEMPO_CONSULT_URL}?text=${encodeURIComponent(pesanPerjalanan(p))}`;
