import { z } from "zod";
import { familyGathering, fgKota, fgLama, fgRombongan, fgTeksPeserta, fgTotalPeserta, fgTujuanKota } from "./family-gathering-garut";

/** Rekomendasi rundown Family Gathering: bentuk permintaan dan jawaban, dipakai halaman dan server. */
export const RUNDOWN_MAKS_HARI = 7;
const tanggal = z.string().regex(/^(\d{4}-\d{2}-\d{2})?$/);
const jumlah = z.number().int().min(0).max(1000);

export const mintaRundownSchema = z.object({
  jenis: z.enum(["perusahaan", "sekolah", "komunitas", "keluarga"]),
  kota: z.enum(["garut", "bandung", "bogor"]),
  berangkat: tanggal,
  pulang: tanggal,
  peserta: z.object({ dewasa: jumlah, anak: jumlah, balita: jumlah }),
  tujuan: z.array(z.string().max(80)).max(60),
  kegiatan: z.array(z.string().max(80)).max(20),
  /** Titik jemput, isian bebas pengunjung; boleh kosong. */
  jemput: z.string().max(120),
});
export type MintaRundown = z.infer<typeof mintaRundownSchema>;

export const rundownSchema = z.object({
  ringkasan: z.string(),
  hari: z.array(z.object({
    judul: z.string(),
    acara: z.array(z.object({ jam: z.string(), kegiatan: z.string(), keterangan: z.string() })),
  })).min(1),
  tips: z.array(z.string()),
});
export type RundownFg = z.infer<typeof rundownSchema>;

/** Jumlah hari rundown: dari tanggal bila diisi, selain itu contoh 2 hari. */
export const hariRundown = (m: Pick<MintaRundown, "berangkat" | "pulang">) => fgLama(m.berangkat, m.pulang)?.hari ?? 2;

/** Pesan untuk pengunjung bila permintaan belum bisa disusun; `null` berarti boleh lanjut. */
export function validasiMintaRundown(m: MintaRundown): string | null {
  if (fgTotalPeserta(m.peserta) < familyGathering.minimalPeserta) return `Isi dulu jumlah pesertanya, minimal ${familyGathering.minimalPeserta} orang.`;
  if (hariRundown(m) > RUNDOWN_MAKS_HARI) return `Rundown otomatis hanya sampai ${RUNDOWN_MAKS_HARI} hari. Untuk perjalanan lebih lama, kirim pilihanmu ke WhatsApp.`;
  return null;
}

/** Hanya tujuan dan kegiatan yang memang ada di daftar kota itu yang diteruskan ke model. */
export function rapikanMintaRundown(m: MintaRundown): MintaRundown {
  const kota = fgKota(m.kota);
  return { ...m, tujuan: fgTujuanKota(kota.id).filter((n) => m.tujuan.includes(n)), kegiatan: kota.kegiatan.filter((k) => m.kegiatan.includes(k)) };
}

const tgl = (iso: string) => new Date(`${iso}T00:00:00+07:00`).toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta" });

/** Data rombongan yang dikirim ke model, sudah dirapikan. */
export function teksMintaRundown(asli: MintaRundown): string {
  const m = rapikanMintaRundown(asli);
  const kota = fgKota(m.kota);
  const lama = fgLama(m.berangkat, m.pulang);
  const hari = hariRundown(m);
  return [
    `Jenis rombongan: ${fgRombongan(m.jenis).label}`,
    `Kota tujuan: ${kota.nama}`,
    lama ? `Tanggal: ${tgl(m.berangkat)} sampai ${tgl(lama.hari > 1 ? m.pulang : m.berangkat)} (${lama.label})` : "Tanggal: belum ditentukan",
    `Jumlah hari rundown: ${hari}`,
    `Jumlah peserta: ${fgTeksPeserta(m.peserta)}`,
    `Titik jemput: ${m.jemput.replace(/\s+/g, " ").trim() || "belum ditentukan"}`,
    m.tujuan.length ? `Tujuan pilihan rombongan: ${m.tujuan.join("; ")}` : "Tujuan pilihan rombongan: belum memilih, mohon dipilihkan dari daftar tujuan yang tersedia",
    `Kegiatan pilihan: ${m.kegiatan.length ? m.kegiatan.join("; ") : "tidak ada"}`,
    `Daftar tujuan yang tersedia di ${kota.nama}: ${kota.kelompok.map((k) => `${k.judul} (${k.tujuan.map((t) => t.nama).join(", ")})`).join("; ")}`,
  ].join("\n");
}

/** Sidik pilihan, untuk tahu apakah rundown yang tampil masih sesuai pilihan terakhir. */
export const kunciRundown = (m: MintaRundown) => JSON.stringify(rapikanMintaRundown(m));

const jamTeks = (menit: number) => `${String(Math.floor(menit / 60) % 24).padStart(2, "0")}.${String(menit % 60).padStart(2, "0")}`;
const tglGeser = (iso: string, tambah: number) => new Date(Date.parse(`${iso}T00:00:00+07:00`) + tambah * 86_400_000).toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta" });
const kalimat = (s: string) => { const t = s.trim(); return t ? `${t[0]!.toUpperCase()}${t.slice(1)}${/[.!?]$/.test(t) ? "" : "."}` : ""; };
type Butir = { kegiatan: string; keterangan: string; durasi: number };

/** Kegiatan pilihan yang punya tempat tetap di rundown; sisanya masuk sore hari pertama. */
const K = { fun: "Fun Game", company: "Company Building", gala: "Gala Dinner", hiburan: "Entertainment", akrab: "Malam keakraban", foto: "Foto keluarga besar", jeep: "Wisata Jeep Gunung Guntur" } as const;
const GAYA: Record<MintaRundown["jenis"], string> = {
  perusahaan: "menonjolkan kebersamaan tim",
  sekolah: "dengan sisi edukasi di tiap kunjungan",
  komunitas: "dengan suasana santai",
  keluarga: "dengan suasana santai untuk semua usia",
};

/**
 * Rundown yang disusun situs sendiri dengan aturan tetap, tanpa model.
 * Dipakai bila penyusunan lewat model tidak tersedia atau gagal, jadi pengunjung selalu mendapat rundown.
 */
export function rundownTetap(asli: MintaRundown): RundownFg {
  const m = rapikanMintaRundown(asli);
  const kota = fgKota(m.kota);
  const lama = fgLama(m.berangkat, m.pulang);
  const hari = Math.min(hariRundown(m), RUNDOWN_MAKS_HARI);
  const longgar = m.peserta.anak + m.peserta.balita > 0;
  const ada = (k: string) => m.kegiatan.includes(k);
  const jemput = m.jemput.replace(/\s+/g, " ").trim();

  // Tujuan: wisata dulu, belanja dan kuliner paling akhir supaya jatuh di hari pulang.
  const kapasitas = Array.from({ length: hari }, (_, i) => (hari === 1 || (i > 0 && i < hari - 1) ? 3 : 2));
  if (ada(K.jeep)) kapasitas[0]! -= 1;
  const muat = kapasitas.reduce((a, b) => a + b, 0);
  const semua = kota.kelompok.flatMap((k) => k.tujuan.map((t) => ({ ...t, belanja: /^belanja/i.test(k.judul) })));
  const dipilihkan = m.tujuan.length === 0;
  const calon = dipilihkan ? kota.kelompok.map((k) => ({ ...k.tujuan[0]!, belanja: /^belanja/i.test(k.judul) })) : semua.filter((t) => m.tujuan.includes(t.nama));
  const wisata = calon.filter((t) => !t.belanja);
  const belanja = calon.filter((t) => t.belanja);
  const urut = dipilihkan && belanja.length && muat > 1 ? [...wisata.slice(0, muat - 1), belanja[0]!] : [...wisata, ...belanja];
  const pakai = urut.slice(0, muat);
  const ditunda = dipilihkan ? [] : urut.slice(muat);

  const malamTerakhir = hari === 1 ? 0 : hari - 2;
  const lain = m.kegiatan.filter((k) => !(Object.values(K) as string[]).includes(k));
  let ambil = 0;

  const susunHari = (i: number) => {
    const awal = i === 0;
    const akhir = i === hari - 1;
    const acara: RundownFg["hari"][number]["acara"] = [];
    let t = 7 * 60;
    let makan = false;
    const tambah = (b: Butir) => { acara.push({ jam: jamTeks(t), kegiatan: b.kegiatan, keterangan: b.keterangan }); t += b.durasi; };
    const makanSiang = () => { if (!makan) { tambah({ kegiatan: "Makan siang dan ibadah", keterangan: "Makan bersama, lalu waktu untuk ibadah dan istirahat sebentar.", durasi: 60 }); makan = true; } };

    if (awal) {
      tambah({ kegiatan: "Penjemputan rombongan", keterangan: `Berkumpul di ${jemput || "titik jemput yang disepakati"}, pendataan peserta, dan pengarahan singkat.`, durasi: 30 });
      tambah({ kegiatan: "Perjalanan ke tujuan pertama", keterangan: "Waktu tempuh menyesuaikan titik jemput rombongan.", durasi: 60 });
    } else {
      tambah({ kegiatan: "Sarapan di penginapan", keterangan: "Sarapan bersama sebelum acara hari ini.", durasi: 60 });
      if (i === 1 && ada(K.fun)) tambah({ kegiatan: K.fun, keterangan: "Permainan kelompok yang ringan dan seru di area penginapan.", durasi: 60 });
      if (akhir) tambah({ kegiatan: "Check out penginapan", keterangan: "Barang bawaan dimuat ke kendaraan sebelum berangkat.", durasi: 30 });
    }

    const butir: Butir[] = [];
    if (awal && ada(K.jeep)) butir.push({ kegiatan: K.jeep, keterangan: "Menyusuri jalur kaki Gunung Guntur dengan jeep bersama pemandu.", durasi: 120 });
    const tempat = pakai.slice(ambil, ambil + kapasitas[i]!);
    ambil += kapasitas[i]!;
    tempat.forEach((tj, n) => {
      butir.push({ kegiatan: tj.nama, keterangan: `${kalimat(tj.ket)} ${longgar ? "Waktu kunjungan dibuat longgar untuk anak." : "Sudah termasuk waktu perpindahan."}`.trim(), durasi: longgar ? 120 : 90 });
      if (awal && n === 0 && ada(K.foto)) butir.push({ kegiatan: K.foto, keterangan: "Foto bersama seluruh rombongan selagi semua masih segar.", durasi: 15 });
      if (awal && n === 0 && hari === 1 && ada(K.fun)) butir.push({ kegiatan: K.fun, keterangan: "Permainan kelompok yang ringan dan seru di area terbuka.", durasi: 60 });
    });
    if (awal) {
      if (!tempat.length && ada(K.foto)) butir.push({ kegiatan: K.foto, keterangan: "Foto bersama seluruh rombongan.", durasi: 15 });
      if (!tempat.length && hari === 1 && ada(K.fun)) butir.push({ kegiatan: K.fun, keterangan: "Permainan kelompok yang ringan dan seru di area terbuka.", durasi: 60 });
      if (ada(K.company)) butir.push({ kegiatan: K.company, keterangan: "Sesi kerja sama tim dipandu fasilitator, ditutup dengan refleksi singkat.", durasi: 90 });
      for (const k of lain) butir.push({ kegiatan: k, keterangan: "Kegiatan tambahan pilihan rombongan.", durasi: 60 });
    }
    if (!butir.length) butir.push({ kegiatan: "Acara bebas dan belanja oleh-oleh", keterangan: `Waktu santai di ${kota.nama} sesuai keinginan rombongan.`, durasi: 120 });
    for (const b of butir) { if (t >= 11 * 60 + 30) makanSiang(); tambah(b); }
    if (!makan) { t = Math.max(t, 12 * 60); makanSiang(); }

    const malam = () => {
      const terakhir = i === malamTerakhir;
      if (terakhir && ada(K.gala)) tambah({ kegiatan: K.gala, keterangan: "Makan malam bersama dengan sambutan dan apresiasi peserta.", durasi: 90 });
      else tambah({ kegiatan: "Makan malam bersama", keterangan: "Makan malam sesuai program.", durasi: 60 });
      if (terakhir && ada(K.hiburan)) tambah({ kegiatan: K.hiburan, keterangan: "Hiburan dan penampilan untuk seluruh rombongan.", durasi: 60 });
      if (i === 0 && ada(K.akrab)) tambah({ kegiatan: K.akrab, keterangan: "Obrolan santai, permainan ringan, dan berbagi cerita.", durasi: 60 });
    };

    if (!akhir) {
      if (awal) { t = Math.max(t, 14 * 60); tambah({ kegiatan: "Check in penginapan", keterangan: "Pembagian kamar dibantu koordinator rombongan.", durasi: 30 }); }
      else tambah({ kegiatan: "Kembali ke penginapan", keterangan: "Perjalanan kembali ke penginapan.", durasi: 30 });
      tambah({ kegiatan: "Istirahat dan ibadah", keterangan: "Waktu bebas untuk istirahat, mandi, dan ibadah.", durasi: 0 });
      t = Math.max(t + 60, 18 * 60 + 30);
      malam();
      tambah({ kegiatan: "Istirahat malam", keterangan: "Acara hari ini selesai.", durasi: 0 });
    } else {
      if (hari === 1 && (ada(K.gala) || ada(K.hiburan) || ada(K.akrab))) {
        if (t < 17 * 60) { tambah({ kegiatan: "Waktu bebas dan ibadah", keterangan: "Istirahat sebelum acara malam.", durasi: 0 }); }
        t = Math.max(t, 18 * 60);
        malam();
      }
      tambah({ kegiatan: "Perjalanan pulang", keterangan: "Waktu tempuh menyesuaikan titik jemput rombongan.", durasi: 60 });
      tambah({ kegiatan: `Tiba di ${jemput || "titik jemput"}`, keterangan: "Acara selesai, sampai jumpa di perjalanan berikutnya.", durasi: 0 });
    }
    return { judul: `Hari ${i + 1}${lama ? ` — ${tglGeser(m.berangkat, i)}` : ""}`, acara };
  };

  const total = fgTotalPeserta(m.peserta);
  const ringkasan = [
    `Rundown ${lama ? lama.label : "contoh 2 Hari 1 Malam"} di ${kota.nama} untuk ${fgTeksPeserta(m.peserta)}, ${GAYA[m.jenis]}.`,
    dipilihkan && pakai.length ? "Karena belum ada tujuan yang dipilih, tujuannya kami pilihkan dari daftar yang tersedia." : "",
    ditunda.length ? `Supaya tidak terburu-buru, ${ditunda.map((t) => t.nama).join(", ")} sebaiknya ditunda atau perjalanannya ditambah harinya.` : "",
  ].filter(Boolean).join(" ");
  const tips = [
    longgar && "Siapkan camilan, baju ganti, dan obat pribadi untuk anak; waktu di tiap tempat sudah dibuat lebih longgar.",
    total >= 30 && "Bagi rombongan ke beberapa kelompok kecil dengan satu koordinator supaya perpindahan lebih cepat.",
    m.jenis === "perusahaan" && "Siapkan sambutan singkat dan apresiasi untuk tim supaya acaranya lebih berkesan.",
    m.jenis === "sekolah" && "Siapkan lembar pengamatan sederhana supaya tiap kunjungan jadi bahan belajar.",
    "Pakai alas kaki yang nyaman, dan bawa jaket tipis serta payung lipat.",
  ].filter((x): x is string => Boolean(x));

  return { ringkasan, hari: Array.from({ length: hari }, (_, i) => susunHari(i)), tips };
}
