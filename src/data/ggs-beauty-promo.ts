import { susunPesanWa } from "@/lib/wa-message";

/** Promo kerja sama Nempo × GGS Beauty. Browser-safe: tanpa database, pesanan lewat formulir ke WhatsApp studio GGS. */
export const GGS_PROMO_KODE = "GGSXNEMPO";
export const GGS_PROMO_DISKON_PERSEN = 30;
/** Hari terakhir promo (termasuk), dihitung dalam WIB. */
export const GGS_PROMO_HARI_TERAKHIR = 20261231;
export const GGS_PROMO_BERLAKU_SAMPAI = "31 Desember 2026";
export const GGS_PROMO_PERIODE = "14 – 31 Desember 2026";
export const GGS_PROMO_SYARAT = ["Wajib reservasi", "Tidak bisa dadakan"];

/** Kontak kedua studio GGS, seperti tertulis di poster promo. Pesanan dikirim ke nomor studionya. */
export const GGS_STUDIO = [
  { id: "beauty", nama: "Beauty", sub: "Salon & Spa", untuk: "Cewek", instagram: "ggsbeauty.hair.co", wa: "0823-4277-7723", waUrl: "https://wa.me/6282342777723" },
  { id: "barber", nama: "Barber", sub: "Barber Shop", untuk: "Cowok", instagram: "hairstudio.ggs.grt", wa: "0813-3335-9200", waUrl: "https://wa.me/6281333359200" },
] as const;
export type GgsStudioId = (typeof GGS_STUDIO)[number]["id"];
export const ggsStudio = (id: GgsStudioId) => GGS_STUDIO.find((s) => s.id === id) ?? GGS_STUDIO[0];
/** Kategori berawalan "barber" dilayani studio barber (cowok); sisanya salon Beauty (cewek). */
export const studioKategoriGgs = (kategoriId: string): GgsStudioId => (kategoriId.startsWith("barber") ? "barber" : "beauty");

/** Isi formulir pesanan; tidak disimpan, hanya dijadikan pesan WhatsApp. */
export const GGS_JENIS_KELAMIN = ["Perempuan", "Laki-laki"] as const;
export const GGS_STATUS_PEMESAN = ["Umum", "Pelajar", "Mahasiswa"] as const;

export type GgsPesanan = {
  nama: string;
  /** Nomor WhatsApp pemesan, supaya studio bisa menghubungi balik. */
  whatsapp: string;
  jenisKelamin: (typeof GGS_JENIS_KELAMIN)[number];
  status: (typeof GGS_STATUS_PEMESAN)[number];
  tanggal: string;
  jam: string;
  catatan?: string;
};

export type GgsTreatment = {
  nama: string;
  /** Keterangan singkat, misalnya durasi atau isi paket. */
  ket?: string;
  /** Harga normal; `sampai` diisi bila harganya rentang. */
  dari: number;
  sampai?: number;
  /** Harga "mulai dari" (Start). */
  mulai?: boolean;
  /** Ikut promo atau tetap harga normal. */
  promo: boolean;
};
export type GgsKelompok = { judul: string; items: GgsTreatment[] };
export type GgsKategori = { id: string; label: string; kelompok: GgsKelompok[] };

const p = (nama: string, dari: number, sampai?: number): GgsTreatment =>
  sampai ? { nama, dari, sampai, promo: true } : { nama, dari, promo: true };
const n = (nama: string, dari: number, sampai?: number, ket?: string): GgsTreatment => ({
  nama,
  dari,
  promo: false,
  ...(sampai ? { sampai } : {}),
  ...(ket ? { ket } : {}),
});

/** Daftar harga GGS Beauty & Barber, promo Nataru 14–31 Des 2026 (harga dalam rupiah). */
export const GGS_KATEGORI: GgsKategori[] = [
  {
    id: "nail",
    label: "Nail",
    kelompok: [
      {
        judul: "Nail Art & Design",
        items: [
          p("Press On Nail", 50000, 100000),
          p("Kuku asli polos/glitter", 50000),
          p("Kuku asli cat eye", 100000),
          p("Kuku asli full cat eye + chrome", 150000),
          p("Fake nail", 100000),
          n("Motif", 5000, 10000),
          p("Kuku palsu full cat eye + chrome", 250000),
          n("Motif sulit", 10000, 15000),
          p("Kuku asli kaki", 50000),
          n("Tambah aksesoris", 2000, 3000),
          p("Tambah nail 1 jari", 10000),
          p("Remover nail", 25000),
        ],
      },
    ],
  },
  {
    id: "hair",
    label: "Hair",
    kelompok: [
      {
        judul: "Haircuts & Styling",
        items: [
          n("Cuci rambut", 25000),
          n("Cuci blow", 50000),
          n("Cuci catok", 50000),
          n("Cuci catok/curly rambut sambung", 60000),
          n("Cuci curly", 55000),
          n("Curly rambut", 45000),
          n("Curly rambut sambung", 55000),
          n("Catok rambut pendek", 40000),
          n("Catok rambut panjang", 45000),
          n("Catok rambut sambung", 50000),
          n("Potong rambut", 50000),
          n("Potong poni", 20000),
          n("Potong cuci catok", 85000),
          n("Potong cuci curly", 90000),
          n("Potong cuci blow", 85000),
        ],
      },
    ],
  },
  {
    id: "colour",
    label: "Colouring",
    kelompok: [
      {
        judul: "Colouring Full Warna · No Bleaching",
        items: [p("Pendek", 200000, 250000), p("Sedang", 250000, 450000), p("Panjang", 350000, 600000)],
      },
      {
        judul: "Colouring Full Warna · Bleaching",
        items: [p("Pendek", 350000, 450000), p("Sedang", 400000, 600000), p("Panjang", 550000, 800000)],
      },
      {
        judul: "Colouring Highlight",
        items: [p("Pendek", 350000), p("Sedang", 450000, 700000), p("Panjang", 650000, 1000000)],
      },
    ],
  },
  {
    id: "treatment",
    label: "Hair Treatment",
    kelompok: [
      {
        judul: "Hair Treatment",
        items: [
          p("Masker ketombe", 150000),
          p("Treatment ketombe", 250000),
          p("Treatment kutu anak (1–5 th) + catok", 175000),
          p("Treatment kutu dewasa + catok", 200000),
          p("Treatment rambut bercabang", 100000),
        ],
      },
      {
        judul: "Creambath",
        items: [
          p("Creambath cultusia", 80000),
          p("Creambath CBD", 120000),
          p("Creambath makarizo", 120000),
          p("Creambath L’Oréal", 150000),
          p("Creambath L’Oréal warna", 175000),
        ],
      },
      {
        judul: "Keratin Treatment",
        items: [p("Pendek (tipis – tebal)", 550000), p("Sedang (tipis – tebal)", 650000, 700000), p("Panjang", 600000, 800000)],
      },
      {
        judul: "Keratin Smoothing",
        items: [p("Pendek", 350000), p("Sedang", 450000, 550000), p("Panjang", 600000, 800000)],
      },
    ],
  },
  {
    id: "massage",
    label: "Massage",
    kelompok: [
      {
        judul: "Massage Service",
        items: [
          p("Full body massage 60 menit", 90000),
          p("Full body massage 90 menit", 120000),
          p("Reflexion 60 menit", 95000),
          { nama: "Pijat urut tradisional khusus pria", dari: 100000, mulai: true, promo: true },
        ],
      },
      { judul: "Face Treatment", items: [p("Totok wajah + masker 45 menit", 65000)] },
      { judul: "MeniPedi", items: [p("MeniPedi", 120000), p("Menicure", 70000), p("Pedicure", 80000)] },
    ],
  },
  {
    id: "body",
    label: "Body",
    kelompok: [
      {
        judul: "Body Treatment",
        items: [
          p("Ratus", 50000),
          p("Waxing ketiak", 50000),
          p("Masker ketiak", 30000),
          p("Waxing tangan", 85000),
          p("Waxing kaki", 130000),
          p("Waxing tangan + kaki", 190000),
          p("Waxing ketiak + tangan + kaki", 230000),
          p("Bekam full body", 140000),
          p("Bekam punggung", 75000),
          p("Bekam tangan", 50000),
          p("Bekam kaki", 50000),
          p("Lulur scrub badan", 80000),
          p("Masker badan", 60000),
          p("Lulur + masker", 120000),
        ],
      },
    ],
  },
  {
    id: "paket",
    label: "Bundling Package",
    kelompok: [
      {
        judul: "Bundling Package",
        items: [
          n("Body massage + reflexy", 140000, undefined, "90 menit"),
          n("Body massage + kerok", 145000, undefined, "90 menit"),
          n("Body massage + scrub + masker badan", 180000, undefined, "120 menit"),
          n("Body massage + totok wajah", 155000, undefined, "90 menit"),
          n("Body massage + reflexy + scrub", 200000, undefined, "120 menit"),
          n("Body massage + reflexy + totok wajah", 200000, undefined, "120 menit"),
          n("Body massage + reflexy + kerok", 195000, undefined, "120 menit"),
          n("Body massage + bekam", 170000),
        ],
      },
    ],
  },
  {
    id: "anak",
    label: "Treatment Anak",
    kelompok: [
      {
        judul: "Khusus Treatment Anak",
        items: [n("Potong rambut", 70000), p("Nail art", 50000), p("Creambath", 80000), p("Treatment kutu (1–5 tahun)", 175000)],
      },
    ],
  },
  {
    id: "barber-cut",
    label: "Hair Cut & Addition",
    kelompok: [
      {
        judul: "Hair Cut",
        items: [n("Anak & Pelajar", 25000), n("Dewasa (only cut)", 35000), n("Botak Licin", 40000), n("Panjang Gondrong", 40000)],
      },
      {
        judul: "Addition",
        items: [
          n("Keramas", 10000),
          n("Potong Kumis", 10000),
          n("Potong Jenggot", 10000),
          n("Pijat Kepala", 25000, undefined, "15 menit"),
          n("Masker / Facial & Pijat Muka", 30000, undefined, "15 menit"),
          n("Pijat Kepala Muka Facial Bahu", 50000, undefined, "30 menit"),
          n("Creambath Pijat Kepala Bahu", 75000, undefined, "30 menit"),
        ],
      },
    ],
  },
  {
    id: "barber-styling",
    label: "Styling & Paket",
    kelompok: [
      {
        judul: "Hair Styling",
        items: [
          p("Perming", 250000),
          p("Keratin Smoothing", 300000),
          p("Colouring No Bleaching", 300000),
          p("Colouring Bleaching", 350000),
          p("Highlight No Bleaching", 250000),
          p("Highlight Bleaching", 300000),
        ],
      },
      {
        judul: "Paket Ekonomis",
        items: [
          n("Paket G (Ganteng)", 45000, undefined, "Potong + Pijat Bahu · 15 menit"),
          n("Paket GP (Ganteng Pisan)", 50000, undefined, "Potong + Pijat Kepala Bahu + Keramas · 15 menit"),
          n("Paket GPS (Ganteng Pisan Sob)", 100000, undefined, "Potong + Creambath Pijat Kepala Bahu + Tonik · 30 menit"),
          n("Paket GPSS (Ganteng Pisan Sob Sob)", 75000, undefined, "Potong + Keramas Tonik + Pijat Kepala Muka + Facial · 30 menit"),
        ],
      },
    ],
  },
];

export const ggsRupiah = (n: number) => `Rp${n.toLocaleString("id-ID")}`;

export function hargaPromoGgs(hargaNormal: number): number {
  return Math.round((hargaNormal * (100 - GGS_PROMO_DISKON_PERSEN)) / 100);
}

function tulisHarga(t: GgsTreatment, hitung: (n: number) => number): string {
  const dari = ggsRupiah(hitung(t.dari));
  if (t.mulai) return `Mulai ${dari}`;
  return t.sampai ? `${dari} – ${ggsRupiah(hitung(t.sampai))}` : dari;
}

export const hargaNormalGgs = (t: GgsTreatment) => tulisHarga(t, (n) => n);
/** Harga promo sebagai teks; `null` bila treatment tidak ikut promo. */
export const hargaPromoGgsTeks = (t: GgsTreatment) => (t.promo ? tulisHarga(t, hargaPromoGgs) : null);

/** Promo berlaku sampai akhir hari terakhir menurut WIB, supaya server dan browser sepakat. */
export function promoGgsAktif(now: Date): boolean {
  const wib = new Date(now.getTime() + 7 * 60 * 60 * 1000);
  const tanggal = wib.getUTCFullYear() * 10000 + (wib.getUTCMonth() + 1) * 100 + wib.getUTCDate();
  return tanggal <= GGS_PROMO_HARI_TERAKHIR;
}

const BULAN = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
const HARI = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
/** "2026-12-20" menjadi "Minggu, 20 Desember 2026". */
export function tanggalGgs(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const bulan = BULAN[(m ?? 0) - 1];
  if (!y || !bulan || !d) return iso;
  return `${HARI[new Date(Date.UTC(y, (m ?? 1) - 1, d)).getUTCDay()]}, ${d} ${bulan} ${y}`;
}
/** "14:00" menjadi "14.00 WIB". */
export const jamGgs = (jam: string) => (/^\d{2}:\d{2}$/.test(jam) ? `${jam.replace(":", ".")} WIB` : jam);

/** Rapikan isian bebas: spasi ganda dan baris baru dijadikan satu spasi supaya tiap data tetap satu baris. */
const rapi = (teks: string | undefined) => (teks ?? "").replace(/\s+/g, " ").trim();

const bagianPemesan = (f: GgsPesanan) => ({
  judul: "Data Pemesan",
  baris: [
    `Nama: ${rapi(f.nama)}`,
    `No. WhatsApp: ${rapi(f.whatsapp)}`,
    `Jenis kelamin: ${f.jenisKelamin}`,
    `Status: ${f.status}`,
    `Tanggal: ${tanggalGgs(f.tanggal)}`,
    `Jam: ${jamGgs(f.jam)}`,
    `Keterangan lain: ${rapi(f.catatan) || "-"}`,
  ],
});
const BAGIAN_PROMO = { judul: "Promo", baris: [`Kode promo: ${GGS_PROMO_KODE}`, `Sumber: Nempo.id`] };
const salamGgs = (studio: GgsStudioId) => `Halo GGS ${ggsStudio(studio).nama}, saya ingin reservasi dengan promo dari Nempo.id.`;
const PENUTUP_GGS = "Mohon konfirmasi jadwal dan total akhirnya. Bukti transfer saya kirim setelah dikonfirmasi. Terima kasih.";

/** Total di situs hanya perkiraan; angka akhir ditetapkan kasir studio. */
export const GGS_CATATAN_TOTAL =
  "Total di atas masih perkiraan. Total akhir akan disesuaikan dan dikonfirmasi oleh admin kasir GGS sebelum pembayaran.";

/** Rekening tujuan pembayaran pesanan GGS; ikut tertulis di pesan WhatsApp. */
export const GGS_REKENING = { bank: "BCA", nomor: "1483026009", atasNama: "IMEL AMELIA" };
const BAGIAN_PEMBAYARAN = {
  judul: "Pembayaran",
  baris: [`Bank: ${GGS_REKENING.bank}`, `No. Rekening: ${GGS_REKENING.nomor}`, `Atas Nama: ${GGS_REKENING.atasNama}`],
};

type GgsBarisPesanan = { t: GgsTreatment; kelompok: string };

const bagianTreatment = (judul: string, { t, kelompok }: GgsBarisPesanan) => {
  const promo = hargaPromoGgsTeks(t);
  return {
    judul,
    baris: [
      `Treatment: ${t.nama}`,
      `Kategori: ${kelompok}`,
      t.ket && `Keterangan: ${t.ket}`,
      `Harga normal: ${hargaNormalGgs(t)}`,
      promo ? `Harga promo: ${promo} (diskon ${GGS_PROMO_DISKON_PERSEN}%)` : "Harga promo: tidak termasuk promo",
    ],
  };
};

/** Tulisan pengganti total bila ada treatment berharga rentang atau "mulai dari". */
export const GGS_TOTAL_OLEH_ADMIN = "Harga akan ditotalkan oleh admin kasir GGS.";

/**
 * Jumlah harga pesanan, atau `null` bila ada treatment berharga rentang atau
 * "mulai dari": angka pastinya baru diketahui kasir, jadi tidak ada total yang ditampilkan.
 */
export function totalGgs(items: { t: GgsTreatment }[]): { normal: string; hemat: string | null; bayar: string } | null {
  if (items.some(({ t }) => t.sampai || t.mulai)) return null;
  const normal = items.reduce((n, { t }) => n + t.dari, 0);
  const bayar = items.reduce((n, { t }) => n + (t.promo ? hargaPromoGgs(t.dari) : t.dari), 0);
  return { normal: ggsRupiah(normal), hemat: normal > bayar ? ggsRupiah(normal - bayar) : null, bayar: ggsRupiah(bayar) };
}

const bagianTotal = (items: GgsBarisPesanan[]) => {
  const total = totalGgs(items);
  return {
    judul: "Total",
    baris: total
      ? [`Jumlah treatment: ${items.length}`, `Total harga normal: ${total.normal}`, total.hemat && `Hemat: ${total.hemat}`, `Perkiraan total bayar: ${total.bayar}`, `Catatan: ${GGS_CATATAN_TOTAL}`]
      : [`Jumlah treatment: ${items.length}`, `Total: ${GGS_TOTAL_OLEH_ADMIN}`],
  };
};

/** Satu pesan untuk satu studio; beberapa treatment menjadi bagian "Treatment 1", "Treatment 2", dst. */
export function pesanKeranjangGgs(studio: GgsStudioId, items: GgsBarisPesanan[], f: GgsPesanan): string {
  return susunPesanWa({
    judul: `Reservasi GGS ${ggsStudio(studio).nama}`,
    salam: salamGgs(studio),
    bagian: [
      bagianPemesan(f),
      ...items.map((it, i) => bagianTreatment(items.length > 1 ? `Treatment ${i + 1}` : "Treatment", it)),
      bagianTotal(items),
      BAGIAN_PROMO,
      BAGIAN_PEMBAYARAN,
    ],
    penutup: PENUTUP_GGS,
  });
}

export function waKeranjangGgsUrl(studio: GgsStudioId, items: GgsBarisPesanan[], f: GgsPesanan): string {
  return `${ggsStudio(studio).waUrl}?text=${encodeURIComponent(pesanKeranjangGgs(studio, items, f))}`;
}

export const pesanPromoGgs = (t: GgsTreatment, kelompok: string, studio: GgsStudioId, f: GgsPesanan) =>
  pesanKeranjangGgs(studio, [{ t, kelompok }], f);
export const waPromoGgsUrl = (t: GgsTreatment, kelompok: string, studio: GgsStudioId, f: GgsPesanan) =>
  waKeranjangGgsUrl(studio, [{ t, kelompok }], f);

/** Kunci satu treatment di halaman Pesanan: kategori, kelompok, dan nama (nama saja bisa kembar). */
export const kunciTreatmentGgs = (kategoriId: string, kelompok: string, nama: string) => `${kategoriId}|${kelompok}|${nama}`;
export type GgsItemPesanan = GgsBarisPesanan & { kunci: string; studio: GgsStudioId };
export function itemPesananGgs(kunci: string): GgsItemPesanan | null {
  const [kategoriId, kelompok, nama] = kunci.split("|");
  const t = GGS_KATEGORI.find((k) => k.id === kategoriId)?.kelompok.find((k) => k.judul === kelompok)?.items.find((i) => i.nama === nama);
  return t && kategoriId && kelompok ? { kunci, studio: studioKategoriGgs(kategoriId), kelompok, t } : null;
}

/** Kategori milik satu studio, untuk tab cewek (Beauty) dan cowok (Barber). */
export const kategoriStudioGgs = (studio: GgsStudioId) => GGS_KATEGORI.filter((k) => studioKategoriGgs(k.id) === studio);
