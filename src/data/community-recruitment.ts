import { NEMPO_WA_URL } from "@/lib/contact";

/**
 * Pilihan minat open recruitment Nempo Community × Kala Muda — satu sumber untuk halaman
 * Recruitment dan halaman Komunitas.
 */
export const interestOptions = [
  "Designer",
  "Web Developer",
  "Content Creator",
  "Videografer dan Fotographer",
  "Marketing",
  "Public Relation",
  "Event Management",
] as const;

/** Pilihan kategori asal pendaftar — satu sumber untuk formulir. */
export const originOptions = ["Sekolah", "Kuliah", "Umum"] as const;

// Keep archive-compatible values while presenting the current eligibility categories.
export const originLabels: Record<(typeof originOptions)[number], string> = {
  Sekolah: "SMK",
  Kuliah: "Kuliah",
  Umum: "Fresh graduate",
};
export const certificateMinimumActiveMonths = 6;
export const communityRules = [
  "Mampu bekerja sama dalam tim dan saling membantu.",
  "Bersedia aktif mengikuti kegiatan, diskusi, dan proyek komunitas sesuai kesepakatan tim.",
  "Bertanggung jawab atas tugas dan menjaga ketepatan waktu.",
  "Berkomunikasi dengan baik, terbuka terhadap masukan, dan memberi kabar jika berhalangan.",
  "Menghargai perbedaan, menjaga sopan santun, dan tidak melakukan perundungan atau diskriminasi.",
  "Mau belajar, berbagi ide, dan mengembangkan kemampuan; tidak harus sudah berpengalaman.",
  "Menjaga nama baik komunitas, menghargai karya orang lain, dan menjaga informasi pribadi anggota.",
] as const;

/** Jenjang karir Nempo Community × Kala Muda: naik setelah aktif minimal 6 bulan. */
export type CareerLevel = {
  /** Urutan jenjang, dimulai dari 1. */
  step: number;
  title: string;
  /** Kapan jenjang ini biasanya dicapai. */
  timing: string;
  detail: string;
  /** Warna aksen jenjang, dipakai kartu syarat & komitmen. */
  accent: string;
};

export const careerLevels: readonly CareerLevel[] = [
  {
    step: 1,
    title: "Anggota",
    timing: "Bulan 0–6",
    detail: "Belajar, ikut kegiatan, dan menyelesaikan tugas tim. Sertifikat keaktifan diberikan setelah minimal 6 bulan.",
    accent: "#6e4bb4",
  },
  {
    step: 2,
    title: "Anggota Aktif",
    timing: "Setelah 6 bulan",
    detail: "Memimpin tugas kecil, mendampingi anggota baru, dan ikut membawa proyek bersama tim.",
    accent: "#1f7a6d",
  },
  {
    step: 3,
    title: "Koordinator Divisi atau Wilayah",
    timing: "12 bulan ke atas",
    detail: "Memimpin satu bidang sesuai minat, atau menggerakkan kegiatan komunitas di wilayahnya.",
    accent: "#c2581f",
  },
  {
    step: 4,
    title: "Core Team",
    timing: "Anggota terpilih",
    detail: "Menentukan program komunitas, menjadi mentor, dan berpeluang masuk tim kerja Nempo.id Creative Company.",
    accent: "#a62f78",
  },
] as const;

/** Aturan kenaikan jenjang yang berlaku di semua tingkat. */
export const careerNote =
  "Kenaikan jenjang dinilai dari keaktifan, tanggung jawab, dan kerja sama tim—bukan hanya lamanya bergabung.";

/** Wilayah yang sedang dibuka: hanya ini yang bisa dipilih saat mendaftar. */
export const openRegions = ["Bandung", "Garut", "Tasikmalaya", "Bogor"] as const;

/**
 * Wilayah Jawa Barat yang belum dibuka: tampil di daftar tetapi tidak bisa dipilih.
 * Kota dan kabupaten bernama sama digabung jadi satu; seluruh Bandung Raya masuk "Bandung".
 */
export const closedRegions = [
  "Kota Banjar",
  "Bekasi",
  "Kabupaten Ciamis",
  "Kabupaten Cianjur",
  "Kota Cimahi",
  "Cirebon",
  "Kota Depok",
  "Kabupaten Indramayu",
  "Kabupaten Karawang",
  "Kabupaten Kuningan",
  "Kabupaten Majalengka",
  "Kabupaten Pangandaran",
  "Kabupaten Purwakarta",
  "Kabupaten Subang",
  "Sukabumi",
  "Kabupaten Sumedang",
] as const;

/** Semua wilayah yang tampil di daftar: yang dibuka dulu, lalu yang belum. */
export const regionOptions = [...openRegions, ...closedRegions] as const;

/** Pilihan hobi; "Lainnya" diisi manual. */
export const hobbyOptions = ["Tari", "Bernyanyi", "Musik", "Lainnya"] as const;

/** Media sosial yang bisa dipilih pendaftar untuk nama akunnya. */
export const socialPlatforms = ["Instagram", "TikTok"] as const;

/** Nama akun tanpa spasi dan tanpa "@" di depan, supaya penulisannya seragam. */
export function normalizeSocialHandle(handle: string) {
  return handle.trim().replace(/^@+/, "").replace(/\s+/g, "");
}

export type CommunityApplication = {
  full_name: string;
  email: string;
  whatsapp: string;
  social_platform?: string;
  social_handle?: string;
  interest: string;
  origin_type: string;
  region?: string;
  origin_name?: string;
  hobby?: string;
  reason?: string;
};

/**
 * Isi pesan WhatsApp yang disiapkan setelah formulir diisi.
 * Disusun per bagian dengan judul tebal (*...*) supaya mudah dibaca tim.
 */
export function buildApplicationMessage(app: CommunityApplication) {
  const handle = app.social_handle ? normalizeSocialHandle(app.social_handle) : "";
  const origin = originOptions.includes(app.origin_type as (typeof originOptions)[number])
    ? originLabels[app.origin_type as (typeof originOptions)[number]]
    : app.origin_type;
  const reason = app.reason?.trim();

  const lines = [
    "*PENDAFTARAN NEMPO COMMUNITY × KALA MUDA*",
    "Halo Nempo! Saya mau daftar Nempo Community × Kala Muda.",
    "",
    "*Data diri*",
    `Nama: ${app.full_name}`,
    `WhatsApp: ${app.whatsapp}`,
    `Email: ${app.email}`,
    ...(handle ? [`${app.social_platform || socialPlatforms[0]}: @${handle}`] : []),
    "",
    "*Pilihan*",
    ...(app.region ? [`Wilayah Nempo Community × Kala Muda: ${app.region}`] : []),
    `Asal: ${origin}${app.origin_name ? ` — ${app.origin_name}` : ""}`,
    `Minat: ${app.interest}`,
    ...(app.hobby ? [`Hobi: ${app.hobby}`] : []),
    ...(reason ? ["", "*Cerita singkat*", reason] : []),
    "",
    "Terima kasih!",
  ];
  return lines.join("\n");
}

/** Tautan WhatsApp resmi Nempo dengan isian formulir sudah terisi. */
export function applicationWaUrl(app: CommunityApplication) {
  return `${NEMPO_WA_URL}?text=${encodeURIComponent(buildApplicationMessage(app))}`;
}
