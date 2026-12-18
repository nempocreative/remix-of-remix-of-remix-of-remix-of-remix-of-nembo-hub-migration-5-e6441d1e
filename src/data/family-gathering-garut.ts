import { NEMPO_CONSULT_URL } from "@/lib/contact";
import { susunPesanWa } from "@/lib/wa-message";

/** Paket Family Gathering City Tour: pelanggan memilih kota lalu tujuannya, harga dikonfirmasi admin. `{kota}` di teks diganti nama kota pilihan. */
/** Lama perjalanan dihitung dari tanggal berangkat dan pulang, bukan dipilih dari daftar paket. */
export type FgLama = { hari: number; label: string };
/** Rombongan datang atas nama siapa; `wajib` menandai nama yang harus diisi. */
export type FgRombongan = { id: "perusahaan" | "sekolah" | "komunitas" | "keluarga"; label: string; namaLabel: string; contoh: string; wajib: boolean };
/** Jumlah peserta per kelompok usia. */
export type FgPeserta = { dewasa: number; anak: number; balita: number };
export type FgHariAcara = { hari: string; acara: string[] };
export type FgTujuan = { nama: string; ket: string };
export type FgKelompok = { judul: string; tujuan: FgTujuan[] };
export type FgKota = { id: "garut" | "bandung" | "bogor"; nama: string; ket: string; kelompok: FgKelompok[]; kegiatan: string[] };

const KEGIATAN_UMUM = ["Fun Game", "Company Building", "Gala Dinner", "Entertainment", "Malam keakraban", "Foto keluarga besar"];

export const familyGathering = {
  label: "PAKET FAMILY GATHERING",
  judul: "Family Gathering City Tour",
  catatanTangan: "pilih kota dan tujuannya",
  deskripsi:
    "Kumpul keluarga besar, kantor, atau komunitas sambil keliling Garut, Bandung, atau Bogor. Kamu yang menentukan mau ke mana saja: pilih kota dan tujuannya, lalu tim Nempo menyusun rute, jadwal, dan penawarannya.",
  jemput: "Penjemputan dari Garut, Bandung, Bogor, Tasikmalaya, Jakarta dan sekitarnya, atau titik kumpul lain yang disepakati.",
  fasilitas: [
    "Transportasi ber-AC pulang pergi, sesuai jumlah peserta",
    "Driver, BBM, dan parkir",
    "Tour leader",
    "Air mineral dan welcome snack",
    "Makan sesuai program",
    "Penginapan untuk perjalanan yang menginap",
    "Tiket masuk tempat wisata",
    "Dokumentasi foto dalam satu tautan",
    "P3K standar",
  ],
  rombongan: [
    { id: "perusahaan", label: "Perusahaan", namaLabel: "Nama perusahaan", contoh: "Misal: PT Maju Bersama", wajib: true },
    { id: "sekolah", label: "Sekolah / Kampus", namaLabel: "Nama sekolah atau kampus", contoh: "Misal: SMAN 1 Garut", wajib: true },
    { id: "komunitas", label: "Komunitas / Grup", namaLabel: "Nama komunitas atau grup", contoh: "Misal: Komunitas Sepeda Garut", wajib: true },
    { id: "keluarga", label: "Keluarga Besar", namaLabel: "Nama keluarga besar (opsional)", contoh: "Misal: Keluarga Besar H. Ahmad", wajib: false },
  ] satisfies FgRombongan[] as FgRombongan[],
  usia: [
    { id: "dewasa", label: "Dewasa", ket: "12 tahun ke atas" },
    { id: "anak", label: "Anak", ket: "2 – 11 tahun" },
    { id: "balita", label: "Balita", ket: "Di bawah 2 tahun" },
  ] satisfies Array<{ id: keyof FgPeserta; label: string; ket: string }> as Array<{ id: keyof FgPeserta; label: string; ket: string }>,
  /** Rombongan paling sedikit sebanyak ini. */
  minimalPeserta: 2,
  acara: {
    sehari: [
      "Penjemputan di titik kumpul yang disepakati",
      "Perjalanan menuju {kota}",
      "Tujuan pilihan pertama dan kedua",
      "Makan siang menu khas {kota}",
      "Fun game ringan (bila dipilih)",
      "Tujuan pilihan berikutnya",
      "Belanja oleh-oleh khas {kota}",
      "Pengantaran kembali ke titik kumpul",
    ],
    pertama: [
      "Penjemputan di titik kumpul yang disepakati",
      "Perjalanan menuju {kota}",
      "Tujuan pilihan pertama dan kedua",
      "Makan siang menu khas {kota}",
      "Check in penginapan dan istirahat",
      "Fun game atau company building (bila dipilih)",
      "Gala dinner atau makan malam bersama",
      "Malam keakraban dan entertainment (bila dipilih)",
      "Bermalam di penginapan",
    ],
    tengah: [
      "Sarapan di penginapan",
      "City tour ke tujuan pilihan berikutnya",
      "Makan siang menu khas {kota}",
      "Kegiatan tambahan pilihan rombongan",
      "Makan malam dan bermalam di penginapan",
    ],
    terakhir: [
      "Sarapan dan check out",
      "City tour ke tujuan pilihan berikutnya",
      "Belanja oleh-oleh khas {kota}",
      "Makan siang sebelum pulang",
      "Pengantaran kembali ke titik kumpul",
    ],
  },
  kota: [
    {
      id: "garut",
      nama: "Garut",
      ket: "Danau, kawah, curug, pantai, dan kulit",
      kegiatan: [...KEGIATAN_UMUM, "Wisata Jeep Gunung Guntur"],
      kelompok: [
        {
          judul: "Danau & taman",
          tujuan: [
            { nama: "Situ Bagendit", ket: "Danau, rakit bambu, sepeda air" },
            { nama: "Situ Cangkuang", ket: "Danau tenang di Leles" },
            { nama: "Situ Cibeureum", ket: "Danau kecil di kaki gunung" },
            { nama: "Kebun Mawar Situhapa", ket: "Taman bunga di Samarang" },
            { nama: "Taman Satwa Cikembulan", ket: "Kebun binatang mini di Kadungora" },
            { nama: "Kebun Teh Dayeuhmanggung", ket: "Hamparan teh di Cilawu" },
            { nama: "Hutan Pinus Cirorek", ket: "Teduh, cocok untuk foto rombongan" },
          ],
        },
        {
          judul: "Kawah & gunung",
          tujuan: [
            { nama: "Kawah Papandayan", ket: "Kawah, hutan mati, jalur landai" },
            { nama: "Talaga Bodas", ket: "Kawah berair putih di Wanaraja" },
            { nama: "Kawah Kamojang", ket: "Kawah dan uap panas bumi" },
            { nama: "Kawasan Gunung Guntur", ket: "Pemandangan kota dari kaki gunung" },
          ],
        },
        {
          judul: "Air terjun & sungai",
          tujuan: [
            { nama: "Curug Orok", ket: "Air terjun di kebun teh Cikajang" },
            { nama: "Curug Sanghyang Taraje", ket: "Air terjun kembar di Pamulihan" },
            { nama: "Curug Cihanyawar", ket: "Air terjun sejuk di Cilawu" },
            { nama: "Leuwi Jurig", ket: "Sungai jernih bertebing batu" },
          ],
        },
        {
          judul: "Air panas & santai",
          tujuan: [
            { nama: "Cipanas Garut", ket: "Pemandian air panas kaki Gunung Guntur" },
            { nama: "Kawasan Darajat", ket: "Kolam air panas di ketinggian" },
            { nama: "Waterpark air panas Cipanas", ket: "Seluncuran dan kolam untuk anak" },
          ],
        },
        {
          judul: "Pantai Garut selatan",
          tujuan: [
            { nama: "Pantai Santolo", ket: "Pasir putih dan perahu nelayan" },
            { nama: "Pantai Sayang Heulang", ket: "Karang dan ombak, dekat Santolo" },
            { nama: "Pantai Rancabuaya", ket: "Pantai karang di Caringin" },
            { nama: "Puncak Guha", ket: "Tebing dengan pemandangan laut lepas" },
          ],
        },
        {
          judul: "Sejarah & budaya",
          tujuan: [
            { nama: "Candi Cangkuang & Kampung Pulo", ket: "Menyeberang naik rakit di Leles" },
            { nama: "Alun-Alun & Masjid Agung Garut", ket: "Ikon pusat kota" },
            { nama: "Kampung Batik Garutan", ket: "Melihat batik tulis khas Garut" },
            { nama: "Kampung Adat Dukuh", ket: "Kampung adat di Cikelet" },
            { nama: "Makam Godog", ket: "Wisata ziarah di Karangpawitan" },
          ],
        },
        {
          judul: "Belanja & kuliner",
          tujuan: [
            { nama: "Sentra Kulit Sukaregang", ket: "Jaket, tas, dan sepatu kulit" },
            { nama: "Pusat oleh-oleh dodol & cokelat", ket: "Dodol, cokelat, dan camilan Garut" },
            { nama: "Sentra Akar Wangi", ket: "Kerajinan akar wangi khas Garut" },
            { nama: "Kuliner khas Garut", ket: "Nasi liwet, baso aci, burayot" },
            { nama: "Sate & domba Garut", ket: "Makan bersama menu domba Garut" },
          ],
        },
      ],
    },
    {
      id: "bandung",
      nama: "Bandung",
      ket: "Ikon kota, Lembang, Dago, dan Ciwidey",
      kegiatan: KEGIATAN_UMUM,
      kelompok: [
        {
          judul: "Ikon kota",
          tujuan: [
            { nama: "Gedung Sate", ket: "Ikon Kota Bandung" },
            { nama: "Gedung Merdeka & Jalan Asia Afrika", ket: "Kawasan bersejarah" },
            { nama: "Alun-Alun Bandung", ket: "Masjid Raya dan taman kota" },
            { nama: "Jalan Braga", ket: "Jalan tua untuk jalan santai dan foto" },
            { nama: "Masjid Raya Al Jabbar", ket: "Masjid terapung di Gedebage" },
            { nama: "Museum Geologi", ket: "Fosil dan batuan, cocok untuk anak" },
            { nama: "Kebun Binatang Bandung", ket: "Satwa di tengah kota" },
            { nama: "Bandung Tour on Bus (Bandros)", ket: "Keliling kota naik bus wisata" },
          ],
        },
        {
          judul: "Lembang",
          tujuan: [
            { nama: "Tangkuban Perahu", ket: "Kawah gunung di Lembang" },
            { nama: "Floating Market Lembang", ket: "Pasar apung dan wahana keluarga" },
            { nama: "Farmhouse Susu Lembang", ket: "Rumah ala Eropa dan susu segar" },
            { nama: "The Great Asia Africa", ket: "Miniatur negara Asia dan Afrika" },
            { nama: "Orchid Forest Cikole", ket: "Hutan pinus dan taman anggrek" },
            { nama: "Dusun Bambu", ket: "Danau, saung, dan taman bermain" },
            { nama: "De Ranch", ket: "Berkuda dan wahana anak" },
            { nama: "Observatorium Bosscha", ket: "Teropong bintang bersejarah" },
          ],
        },
        {
          judul: "Bandung utara & Dago",
          tujuan: [
            { nama: "Tebing Keraton", ket: "Pemandangan hutan dari atas tebing" },
            { nama: "Taman Hutan Raya Djuanda", ket: "Hutan kota, Goa Jepang dan Goa Belanda" },
            { nama: "Punclut", ket: "Makan sambil melihat kota dari atas" },
            { nama: "Curug Dago", ket: "Air terjun dekat kota" },
          ],
        },
        {
          judul: "Ciwidey & Pangalengan",
          tujuan: [
            { nama: "Kawah Putih Ciwidey", ket: "Danau kawah di Bandung selatan" },
            { nama: "Situ Patenggang", ket: "Danau di tengah kebun teh" },
            { nama: "Kebun Teh Rancabali", ket: "Hamparan teh untuk foto rombongan" },
            { nama: "Ranca Upas", ket: "Penangkaran rusa dan perkemahan" },
            { nama: "Glamping Lakeside Rancabali", ket: "Resto kapal pinisi di tepi danau" },
            { nama: "Situ Cileunca", ket: "Danau dan arung jeram Pangalengan" },
            { nama: "Nimo Highland", ket: "Jembatan kaca di kebun teh" },
          ],
        },
        {
          judul: "Air panas & budaya",
          tujuan: [
            { nama: "Sari Ater Hot Spring", ket: "Pemandian air panas Ciater" },
            { nama: "Air panas Ciwalini", ket: "Kolam air panas di kebun teh Ciwidey" },
            { nama: "Saung Angklung Udjo", ket: "Pertunjukan angklung" },
            { nama: "Museum Konferensi Asia Afrika", ket: "Sejarah KAA 1955" },
          ],
        },
        {
          judul: "Wahana keluarga",
          tujuan: [
            { nama: "Trans Studio Bandung", ket: "Taman bermain dalam ruangan" },
            { nama: "Kampung Gajah Wonderland", ket: "Wahana keluarga di Parongpong" },
            { nama: "Kiara Artha Park", ket: "Taman kota dan air mancur" },
          ],
        },
        {
          judul: "Belanja & kuliner",
          tujuan: [
            { nama: "Pusat oleh-oleh Bandung", ket: "Bolu, brownies, batagor" },
            { nama: "Factory outlet", ket: "Belanja pakaian" },
            { nama: "Pasar Baru Trade Center", ket: "Kain, pakaian, dan oleh-oleh" },
            { nama: "Sentra sepatu Cibaduyut", ket: "Sepatu dan tas kulit" },
            { nama: "Kuliner khas Bandung", ket: "Nasi timbel, batagor, surabi" },
          ],
        },
      ],
    },
    {
      id: "bogor",
      nama: "Bogor",
      ket: "Kebun Raya, Puncak, curug, dan Sentul",
      kegiatan: KEGIATAN_UMUM,
      kelompok: [
        {
          judul: "Ikon kota",
          tujuan: [
            { nama: "Kebun Raya Bogor", ket: "Taman luas di tengah kota" },
            { nama: "Kawasan Istana Bogor", ket: "Melihat istana dan rusa dari luar pagar" },
            { nama: "Jalan Suryakencana", ket: "Kawasan pecinan dan jajanan" },
            { nama: "Tugu Kujang", ket: "Tugu ikon kota Bogor" },
            { nama: "Museum Zoologi Bogor", ket: "Koleksi satwa awetan dan kerangka paus" },
            { nama: "Museum PETA", ket: "Sejarah tentara Pembela Tanah Air" },
            { nama: "Taman Sempur", ket: "Lapangan dan taman kota" },
          ],
        },
        {
          judul: "Puncak",
          tujuan: [
            { nama: "Kebun Teh Puncak", ket: "Jalan santai di kebun teh" },
            { nama: "Kebun Teh Gunung Mas", ket: "Tea walk dan agrowisata teh" },
            { nama: "Telaga Warna", ket: "Danau di kawasan Puncak" },
            { nama: "Masjid Atta'awun", ket: "Masjid di Puncak Pass" },
            { nama: "Taman Wisata Riung Gunung", ket: "Bukit pandang kebun teh" },
            { nama: "Taman Bunga Nusantara", ket: "Taman bunga bertema" },
            { nama: "Kebun Raya Cibodas", ket: "Kebun raya di kaki Gunung Gede" },
          ],
        },
        {
          judul: "Curug & alam",
          tujuan: [
            { nama: "Curug Cilember", ket: "Air terjun bertingkat" },
            { nama: "Curug Bidadari", ket: "Air terjun dengan kolam di Sentul" },
            { nama: "Curug Leuwi Hejo", ket: "Sungai jernih berbatu" },
            { nama: "Curug Nangka", ket: "Air terjun di kaki Gunung Salak" },
            { nama: "Gunung Pancar", ket: "Hutan pinus dan air panas" },
            { nama: "Situ Gede", ket: "Danau di tepi hutan penelitian" },
            { nama: "Gunung Salak Endah", ket: "Kawasan curug dan udara sejuk" },
          ],
        },
        {
          judul: "Wisata keluarga",
          tujuan: [
            { nama: "Taman Safari Bogor", ket: "Melihat satwa dari kendaraan" },
            { nama: "Cimory Dairyland", ket: "Peternakan dan taman bermain" },
            { nama: "Taman Wisata Matahari", ket: "Wahana dan permainan keluarga" },
            { nama: "The Jungle Waterpark", ket: "Wahana air untuk keluarga" },
            { nama: "JungleLand Sentul", ket: "Taman bermain wahana" },
            { nama: "Kuntum Farmfield", ket: "Memberi makan ternak dan memetik sayur" },
            { nama: "Taman Wisata Mekarsari", ket: "Kebun buah dan wahana keluarga" },
            { nama: "Devoyage Bogor", ket: "Taman bertema bangunan Eropa" },
          ],
        },
        {
          judul: "Budaya & edukasi",
          tujuan: [
            { nama: "Kampung Budaya Sindang Barang", ket: "Kampung adat Sunda" },
            { nama: "Prasasti Batutulis", ket: "Peninggalan Kerajaan Pajajaran" },
            { nama: "Pura Parahyangan Agung Jagatkarta", ket: "Pura di kaki Gunung Salak" },
            { nama: "Sentra kerajinan Bogor", ket: "Melihat pembuatan kerajinan lokal" },
          ],
        },
        {
          judul: "Belanja & kuliner",
          tujuan: [
            { nama: "Pusat oleh-oleh Bogor", ket: "Roti unyil, lapis talas, asinan" },
            { nama: "Kuliner khas Bogor", ket: "Soto mi, doclang, cungkring" },
            { nama: "Factory outlet Pajajaran", ket: "Belanja pakaian" },
            { nama: "Sentra tas Tajur", ket: "Belanja tas dan koper" },
          ],
        },
      ],
    },
  ] satisfies FgKota[] as FgKota[],
  requestNote: "Tujuan yang kamu mau belum ada di daftar? Tulis saja di kolom tujuan lain.",
  hargaNote: "Harga belum tercantum: mengikuti tujuan yang dipilih, jumlah peserta, dan tanggal, lalu dikonfirmasi tim Nempo di WhatsApp.",
  perlengkapan: [
    { judul: "Pakaian & alas kaki", isi: ["Jaket atau sweater, udara pegunungan sejuk", "Pakaian ganti secukupnya", "Sepatu atau sandal yang nyaman untuk berjalan", "Sandal cadangan untuk ke pemandian air panas"] },
    { judul: "Perlengkapan pribadi", isi: ["Obat-obatan pribadi", "Topi dan kacamata hitam", "Payung atau jas hujan ringan", "Perlengkapan mandi"] },
    { judul: "Untuk danau & air panas", isi: ["Handuk kecil dan pakaian renang", "Kantong tahan air untuk baju basah", "Sunblock dan losion anti nyamuk"] },
    { judul: "Lain-lain", isi: ["Ponsel atau kamera dengan baterai penuh dan powerbank", "Uang tunai secukupnya", "Kartu identitas", "Perlengkapan ibadah"] },
  ],
};

export const fgKota = (id: string): FgKota => familyGathering.kota.find((k) => k.id === id) ?? (familyGathering.kota[0] as FgKota);
export const fgRombongan = (id: string): FgRombongan => familyGathering.rombongan.find((r) => r.id === id) ?? (familyGathering.rombongan[0] as FgRombongan);
const bulat = (n: number) => (Number.isFinite(n) && n > 0 ? Math.floor(n) : 0);
export const fgTotalPeserta = (p: FgPeserta) => bulat(p.dewasa) + bulat(p.anak) + bulat(p.balita);
/** "45 orang (40 dewasa, 4 anak, 1 balita)"; rinciannya hanya ditulis bila ada anak atau balita. */
export function fgTeksPeserta(p: FgPeserta): string {
  const total = fgTotalPeserta(p);
  const rinci = familyGathering.usia.map((u) => ({ n: bulat(p[u.id]), label: u.label.toLowerCase() })).filter((r) => r.n > 0);
  return bulat(p.anak) + bulat(p.balita) > 0 ? `${total} orang (${rinci.map((r) => `${r.n} ${r.label}`).join(", ")})` : `${total} orang`;
}
export const fgTujuanKota = (id: string) => fgKota(id).kelompok.flatMap((k) => k.tujuan.map((t) => t.nama));
/** Mengganti `{kota}` di teks gambaran acara dengan nama kota pilihan. */
export const fgTeks = (teks: string, kota: FgKota) => teks.replaceAll("{kota}", kota.nama);

export type FgPesanan = {
  /** Nama penanggung jawab rombongan. */
  nama: string;
  jenis: FgRombongan["id"];
  /** Nama perusahaan, sekolah, komunitas, atau keluarga besar. */
  instansi: string;
  kota: FgKota["id"];
  /** Tanggal berangkat dan pulang, `YYYY-MM-DD`; kosong berarti tanggalnya fleksibel. */
  berangkat: string;
  pulang: string;
  peserta: FgPeserta;
  jemput: string;
  tujuan: string[];
  kegiatan: string[];
  tujuanLain: string;
  catatan: string;
};

export const tanggalPanjang = (iso: string) => {
  const d = new Date(`${iso}T00:00:00+07:00`);
  return Number.isNaN(d.getTime()) ? "" : d.toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta" });
};

const hariKe = (iso: string) => (/^\d{4}-\d{2}-\d{2}$/.test(iso) ? Date.parse(`${iso}T00:00:00Z`) / 86_400_000 : Number.NaN);
const labelLama = (hari: number) => (hari <= 1 ? "1 Hari" : `${hari} Hari ${hari - 1} Malam`);

/** Lama perjalanan dari tanggal berangkat sampai pulang; pulang kosong atau lebih awal dianggap pulang hari itu juga. Tanpa tanggal berangkat hasilnya `null`. */
export function fgLama(berangkat: string, pulang: string): FgLama | null {
  const a = hariKe(berangkat);
  if (Number.isNaN(a)) return null;
  const b = hariKe(pulang);
  const hari = Number.isNaN(b) || b < a ? 1 : b - a + 1;
  return { hari, label: labelLama(hari) };
}

/** Gambaran acara untuk jumlah hari tertentu: hari pertama, hari-hari di tengah, lalu hari terakhir. */
export function fgItinerary(hari: number): FgHariAcara[] {
  const { sehari, pertama, tengah, terakhir } = familyGathering.acara;
  if (hari <= 1) return [{ hari: "Hari itu", acara: sehari }];
  return [
    { hari: "Hari pertama", acara: pertama },
    ...Array.from({ length: hari - 2 }, (_, i) => ({ hari: `Hari ke-${i + 2}`, acara: tengah })),
    { hari: "Hari terakhir", acara: terakhir },
  ];
}

/** Saran jumlah tujuan supaya perjalanan tidak terburu-buru. */
export const fgSaran = (hari: number) =>
  hari <= 1 ? "Enaknya 3 sampai 4 tujuan supaya tidak terburu-buru." : `Leluasa untuk ${hari * 3 - 1} sampai ${hari * 3 + 1} tujuan, plus malam keakraban.`;

export function pesanFamilyGathering(p: FgPesanan): string {
  const kota = fgKota(p.kota);
  // Urutan mengikuti daftar di halaman, dan hanya nama yang memang ada di daftar kota itu.
  const tujuan = fgTujuanKota(kota.id).filter((n) => p.tujuan.includes(n));
  const kegiatan = kota.kegiatan.filter((k) => p.kegiatan.includes(k));
  const lama = fgLama(p.berangkat, p.pulang);
  const rombongan = fgRombongan(p.jenis);
  return susunPesanWa({
    judul: `Family Gathering ${kota.nama} City Tour`,
    salam: `Halo Nempo, saya ingin paket Family Gathering ${kota.nama} City Tour.`,
    bagian: [
      {
        judul: "Data Rombongan",
        baris: [
          `Jenis rombongan: ${rombongan.label}`,
          p.instansi.trim() && `${rombongan.namaLabel.replace(" (opsional)", "")}: ${p.instansi.trim()}`,
          `Penanggung jawab: ${p.nama.trim()}`,
        ],
      },
      {
        judul: "Rencana Perjalanan",
        baris: [
          `Kota tujuan: ${kota.nama}`,
          ...(lama
            ? [`Berangkat: ${tanggalPanjang(p.berangkat)}`, `Pulang: ${tanggalPanjang(lama.hari > 1 ? p.pulang : p.berangkat)}`, `Durasi: ${lama.label}`]
            : ["Tanggal: Fleksibel"]),
          `Jumlah peserta: ${fgTeksPeserta(p.peserta)}`,
          `Titik jemput: ${p.jemput.trim() || "Ingin diskusi"}`,
        ],
      },
      {
        judul: "Tujuan Pilihan",
        baris: tujuan.length || p.tujuanLain.trim()
          ? [...tujuan.map((n, i) => `${i + 1}. ${n}`), p.tujuanLain.trim() && `Tujuan lain: ${p.tujuanLain.trim()}`]
          : ["Belum memilih, mohon rekomendasi tim Nempo."],
      },
      { judul: "Kegiatan Tambahan", baris: kegiatan.map((k) => `- ${k}`) },
      { judul: "Catatan", baris: [p.catatan.trim()] },
    ],
    penutup: "Mohon susunan rute, fasilitas, dan penawaran harganya. Terima kasih.",
  });
}

export const waFamilyGatheringUrl = (p: FgPesanan) => `${NEMPO_CONSULT_URL}?text=${encodeURIComponent(pesanFamilyGathering(p))}`;

/** Tanggal pulang setelah tanggal berangkat diganti: tetap, kecuali kosong atau lebih awal dari berangkat. Berangkat yang kosong (sedang diketik ulang) tidak menghapus tanggal pulang. */
export function fgPulangSetelahBerangkat(berangkat: string, pulang: string): string {
  if (!berangkat) return pulang;
  return !pulang || pulang < berangkat ? berangkat : pulang;
}

/** Tanggal berangkat setelah tanggal pulang diganti: tetap, kecuali kosong atau lebih lambat dari pulang. Pulang yang kosong (sedang diganti) tidak menghapus tanggal berangkat. */
export function fgBerangkatSetelahPulang(pulang: string, berangkat: string): string {
  if (!pulang) return berangkat;
  return !berangkat || berangkat > pulang ? pulang : berangkat;
}
