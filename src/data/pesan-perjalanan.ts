import { NEMPO_CONSULT_URL } from "@/lib/contact";
import { susunPesanWa } from "@/lib/wa-message";
import { familyGathering, fgLama, fgTeksPeserta, tanggalPanjang, type FgPeserta } from "./family-gathering-garut";
import { jeepGarut } from "./jeep-garut";
import { kotaPerjalanan, kotaPerjalananById, type KotaPerjalanan } from "./kota-perjalanan";

/**
 * Jenis perjalanan yang bisa dipesan langsung dari kartu di beranda.
 * `sehari`: pulang pergi di hari yang sama, hanya satu tanggal. `menginap`: pengunjung memilih tempat menginapnya.
 * `jeep`: wisata jeep, hanya di kota yang punya rute jeep dan destinasinya adalah rute itu. `sebut`: nama jenis di pesan WhatsApp.
 */
export const jenisPerjalanan = [
  { id: "family-gathering", label: "Family Gathering", ket: "Acara rombongan keluarga besar, kantor, atau komunitas: wisata plus kegiatan bersama.", minimal: familyGathering.minimalPeserta, sehari: false, menginap: true, jeep: false, sebut: "Family Gathering" },
  { id: "city-tour", label: "City Tour", ket: "Keliling kota dalam sehari, pulang pergi tanpa menginap.", minimal: 1, sehari: true, menginap: false, jeep: false, sebut: "City Tour" },
  { id: "trip", label: "Trip", ket: "Liburan menginap bareng teman atau keluarga, bebas pilih tempat menginapnya.", minimal: 1, sehari: false, menginap: true, jeep: false, sebut: "Trip" },
  { id: "jeep", label: "Jeep", ket: "Offroad jeep, pilih kota lalu rutenya.", minimal: 3, sehari: true, menginap: false, jeep: true, sebut: "Wisata Jeep" },
] as const;
export type JenisPerjalanan = (typeof jenisPerjalanan)[number];

/** Tempat menginap yang bisa dipilih; kosong berarti minta rekomendasi. */
export const pilihanMenginap = ["Hotel", "Vila", "Homestay"] as const;

/** Rute jeep per kota; hanya kota di daftar ini yang bisa dipilih untuk Jeep. Rute Garut ikut halaman Wisata Jeep Garut. */
export const ruteJeep: Record<string, readonly string[]> = {
  garut: jeepGarut.trips.map((t) => t.name),
  bandung: ["Offroad Cikole Lembang", "Offroad Sukawana", "Offroad Kebun Teh Pangalengan", "Jeep Kawah Putih Ciwidey"],
  bogor: ["Offroad Puncak Cisarua", "Offroad Kebun Teh Gunung Mas", "Offroad Megamendung", "Offroad Sentul"],
  yogyakarta: ["Lava Tour Merapi", "Sunrise Merapi", "Jeep Gumuk Pasir Parangkusumo", "Jeep Pantai Gunungkidul"],
  "malang-batu": ["Sunrise Bromo", "Bromo Lautan Pasir & Bukit Teletubbies", "Jeep Tumpak Sewu", "Offroad Coban Talun Batu"],
  bali: ["Sunrise Gunung Batur", "Black Lava Kintamani", "Offroad Hutan Pinus Kintamani"],
};
/** Kota yang jeepnya sudah bisa dipesan; kota lain di `ruteJeep` tampil sebagai "segera" dan belum bisa dipilih. */
export const kotaJeepAktif: readonly string[] = ["garut"];
/** Kota yang punya rute jeep, urut seperti daftar kota. */
export const kotaJeep = kotaPerjalanan.filter((k) => ruteJeep[k.id]);
/** Kota untuk satu jenis perjalanan: Jeep jatuh ke Garut bila jeep di kota itu belum aktif. */
export const kotaUntukJenis = (jenisId: string, kotaId: string) => (jenisPerjalananById(jenisId).jeep && !kotaJeepAktif.includes(kotaId) ? "garut" : kotaPerjalananById(kotaId).id);

/** Kota dan daftar pilihan destinasi untuk satu jenis perjalanan: Jeep memakai rute jeep kota itu, jenis lain memakai daftar wisatanya. */
export function pilihanTujuan(jenisId: string, kotaId: string): KotaPerjalanan {
  const kota = kotaPerjalananById(kotaUntukJenis(jenisId, kotaId));
  if (!jenisPerjalananById(jenisId).jeep) return kota;
  return { ...kota, kelompok: [{ judul: "Rute jeep", tujuan: (ruteJeep[kota.id] ?? []).map((nama) => ({ nama })) }] };
}
const namaTujuan = (jenisId: string, kotaId: string) => pilihanTujuan(jenisId, kotaId).kelompok.flatMap((g) => g.tujuan.map((t) => t.nama));

/** `kota`: id dari `kotaPerjalanan`. `tujuan`: destinasi dari daftar kota itu, boleh lebih dari satu. `tujuanLain`: destinasi yang diketik sendiri karena tidak ada di daftar. Keduanya kosong berarti minta rekomendasi. `menginap`: salah satu `pilihanMenginap` atau kosong. */
export type PesananPerjalanan = { jenis: JenisPerjalanan["id"]; kota: string; berangkat: string; pulang: string; peserta: FgPeserta; tujuan: readonly string[]; tujuanLain: string; menginap: string };

/** Destinasi ketikan pengunjung: satu baris, paling banyak 100 huruf, tanpa tanda format WhatsApp. */
export const rapikanTujuanLain = (s: string) => s.replace(/[*_~`]/g, "").replace(/\s+/g, " ").trim().slice(0, 100).trim();

/** Destinasi yang ikut tertulis: pilihan yang memang ada di daftar kota itu (urut seperti daftar), lalu ketikan "Lainnya". */
export function tujuanPerjalanan(p: Pick<PesananPerjalanan, "jenis" | "kota" | "tujuan" | "tujuanLain">): string[] {
  const lain = rapikanTujuanLain(p.tujuanLain);
  return [...namaTujuan(p.jenis, p.kota).filter((n) => p.tujuan.includes(n)), ...(lain ? [`Lainnya: ${lain}`] : [])];
}

export const jenisPerjalananById = (id: string): JenisPerjalanan => jenisPerjalanan.find((j) => j.id === id) ?? jenisPerjalanan[0];

/** Pesan WhatsApp dari kartu pemesanan beranda, dibagi per bagian: rencana, jadwal, destinasi bernomor, peserta dan penginapan; tanpa harga, tanggal kosong ditulis fleksibel. */
export function pesanPerjalanan(p: PesananPerjalanan): string {
  const jenis = jenisPerjalananById(p.jenis);
  const kota = pilihanTujuan(p.jenis, p.kota);
  const lama = jenis.sehari ? null : fgLama(p.berangkat, p.pulang);
  // Hanya destinasi dari daftar kota itu dan tempat menginap yang memang ada di daftar yang ikut tertulis.
  const tujuan = namaTujuan(p.jenis, p.kota).filter((n) => p.tujuan.includes(n));
  const lain = rapikanTujuanLain(p.tujuanLain);
  const menginap = pilihanMenginap.find((m) => m === p.menginap);
  const pakaiMenginap = jenis.menginap && (!lama || lama.hari > 1);
  return susunPesanWa({
    judul: `${jenis.sebut} ${kota.nama}`,
    salam: `Halo Nempo, saya ingin pesan ${jenis.sebut} ke ${kota.nama}.`,
    bagian: [
      { judul: "Rencana Perjalanan", baris: [`Jenis perjalanan: ${jenis.sebut}`, `Kota tujuan: ${kota.nama}`] },
      {
        judul: "Jadwal",
        baris: jenis.sehari
          ? [`Tanggal: ${p.berangkat ? tanggalPanjang(p.berangkat) : "Fleksibel"}`, "Durasi: 1 hari, tanpa menginap"]
          : lama
            ? [`Berangkat: ${tanggalPanjang(p.berangkat)}`, `Pulang: ${tanggalPanjang(lama.hari > 1 ? p.pulang : p.berangkat)}`, `Durasi: ${lama.label}`]
            : ["Tanggal: Fleksibel"],
      },
      {
        judul: jenis.jeep ? "Rute Jeep Pilihan" : "Destinasi Pilihan",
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
