import { familyGathering } from "./family-gathering-garut";

/**
 * Kota tujuan kartu pemesanan perjalanan di beranda: tiga kota Family Gathering (destinasinya ikut daftar halaman itu)
 * ditambah kota wisata lain. Tanpa harga; destinasi hanya nama tempat untuk ditulis ke pesan WhatsApp.
 */
export type KotaPerjalanan = { id: string; nama: string; wilayah: string; kelompok: { judul: string; tujuan: { nama: string }[] }[] };

const kota = (id: string, nama: string, wilayah: string, kelompok: Record<string, string[]>): KotaPerjalanan => ({
  id, nama, wilayah, kelompok: Object.entries(kelompok).map(([judul, daftar]) => ({ judul, tujuan: daftar.map((n) => ({ nama: n })) })),
});

export const kotaPerjalanan: KotaPerjalanan[] = [
  ...familyGathering.kota.map((k) => ({ id: k.id, nama: k.nama, wilayah: "Jawa Barat", kelompok: k.kelompok })),
  kota("pangandaran", "Pangandaran", "Jawa Barat", {
    "Pantai": ["Pantai Pangandaran", "Pantai Pasir Putih", "Pantai Batu Karas", "Pantai Batu Hiu", "Pantai Madasari", "Pantai Karapyak", "Pantai Karang Nini", "Pantai Lembah Putri"],
    "Sungai & petualangan": ["Green Canyon (Cukang Taneuh)", "Citumang", "Santirah River Tubing", "Jojogan", "Curug Bojong", "Goa Lanang"],
    "Alam & edukasi": ["Cagar Alam Pananjung", "Goa Jepang Pananjung", "Hutan Mangrove Bulaksetra", "Penangkaran Penyu Batu Hiu", "Pulau Nusakambangan dari laut"],
    "Belanja & kuliner": ["Pasar Ikan Pangandaran", "Kuliner seafood", "Pusat oleh-oleh Pangandaran", "Kampung Turis"],
  }),
  kota("jakarta", "Jakarta", "Jakarta", {
    "Ikon kota": ["Monumen Nasional (Monas)", "Kota Tua Jakarta", "Masjid Istiqlal & Gereja Katedral", "Bundaran HI", "Gelora Bung Karno", "Lapangan Banteng", "Pelabuhan Sunda Kelapa", "Jakarta International Stadium"],
    "Museum & sejarah": ["Museum Nasional", "Museum Fatahillah", "Museum Bank Indonesia", "Museum Wayang", "Museum MACAN", "Galeri Nasional Indonesia", "Planetarium & Taman Ismail Marzuki", "Lubang Buaya"],
    "Rekreasi keluarga": ["Taman Impian Jaya Ancol", "Dunia Fantasi (Dufan)", "Sea World Ancol", "Atlantis Water Adventure", "Taman Mini Indonesia Indah", "Taman Margasatwa Ragunan", "Jakarta Aquarium", "KidZania Jakarta"],
    "Pesisir & pulau": ["Kepulauan Seribu", "Pulau Tidung", "Pulau Pari", "Pulau Harapan", "Pantai Indah Kapuk", "Hutan Mangrove PIK"],
    "Budaya, belanja & kuliner": ["Setu Babakan", "Glodok & Petak Sembilan", "Pasar Baru", "Tanah Abang", "Blok M", "Kuliner Betawi"],
  }),
  kota("yogyakarta", "Yogyakarta", "Jawa Tengah & Yogyakarta", {
    "Candi & budaya": ["Candi Prambanan", "Candi Borobudur", "Candi Ratu Boko", "Candi Ijo", "Candi Mendut", "Keraton Yogyakarta", "Taman Sari", "Museum Ullen Sentalu", "Sendratari Ramayana"],
    "Keliling kota": ["Malioboro", "Tugu Jogja", "Titik Nol Kilometer", "Alun-Alun Kidul", "Benteng Vredeburg", "Museum Sonobudoyo", "Kotagede", "Taman Pintar"],
    "Merapi & Sleman": ["Lava Tour Merapi", "Kaliurang", "Bunker Kaliadem", "Tebing Breksi", "Obelix Hills", "HeHa Sky View", "Bukit Bintang"],
    "Bantul & pantai selatan": ["Pantai Parangtritis", "Gumuk Pasir Parangkusumo", "Hutan Pinus Mangunan", "Puncak Becici", "Kebun Buah Mangunan", "Desa Wisata Kasongan"],
    "Gunungkidul": ["Goa Pindul", "Goa Jomblang", "Pantai Indrayanti", "Pantai Baron", "Pantai Timang", "Pantai Wediombo", "HeHa Ocean View", "Gunung Api Purba Nglanggeran"],
    "Kulon Progo": ["Kalibiru", "Kebun Teh Nglinggo", "Pantai Glagah", "Air Terjun Kedung Pedut"],
    "Belanja & kuliner": ["Pasar Beringharjo", "Pusat oleh-oleh bakpia", "Gudeg Wijilan", "Sentra perak Kotagede"],
  }),
  kota("semarang", "Semarang", "Jawa Tengah & Yogyakarta", {
    "Ikon kota": ["Lawang Sewu", "Kota Lama Semarang", "Gereja Blenduk", "Klenteng Sam Poo Kong", "Masjid Agung Jawa Tengah", "Simpang Lima", "Tugu Muda", "Pagoda Avalokitesvara", "Kampung Pelangi"],
    "Alam & pegunungan": ["Candi Gedong Songo", "Umbul Sidomukti", "Bandungan", "Rawa Pening", "Brown Canyon", "Goa Kreo", "Curug Lawe Benowo"],
    "Wisata keluarga": ["Saloka Theme Park", "Dusun Semilir", "Cimory on the Valley", "Museum Kereta Api Ambarawa", "Semarang Zoo", "Kampoeng Kopi Banaran"],
    "Pesisir": ["Pantai Marina", "Maerokoco", "Pantai Tirang"],
    "Belanja & kuliner": ["Pusat oleh-oleh Pandanaran", "Pasar Semawis", "Kampung Batik Semarang", "Kuliner lumpia & bandeng presto"],
  }),
  kota("malang-batu", "Malang & Batu", "Jawa Timur", {
    "Kota Batu": ["Jatim Park 1", "Jatim Park 2 & Batu Secret Zoo", "Jatim Park 3", "Museum Angkut", "Batu Night Spectacular", "Eco Green Park", "Selecta", "Alun-Alun Kota Batu", "Batu Love Garden (Baloga)", "Predator Fun Park"],
    "Alam Batu & sekitarnya": ["Coban Rondo", "Coban Talun", "Paralayang Gunung Banyak", "Petik apel Batu", "Pemandian air panas Cangar", "Taman Langit Gunung Banyak"],
    "Kota Malang": ["Kampung Warna-Warni Jodipan", "Kampung Biru Arema", "Alun-Alun Malang", "Kayutangan Heritage", "Museum Brawijaya", "Jalan Ijen", "Hawai Waterpark"],
    "Bromo & Malang raya": ["Gunung Bromo", "Bukit Teletubbies", "Air Terjun Tumpak Sewu", "Coban Pelangi", "Candi Singosari", "Kebun Teh Wonosari"],
    "Pantai Malang selatan": ["Pantai Balekambang", "Pantai Tiga Warna", "Pantai Goa Cina", "Pantai Sendang Biru", "Pulau Sempu"],
    "Belanja & kuliner": ["Pusat oleh-oleh apel & keripik", "Bakso Malang", "Pasar Parkiran Batu"],
  }),
  kota("bali", "Bali", "Bali & Nusa Tenggara", {
    "Bali selatan": ["Pantai Kuta", "Pantai Seminyak", "Pantai Jimbaran", "Pantai Pandawa", "Pantai Melasti", "Pantai Dreamland", "Pantai Sanur", "Tanjung Benoa", "Pura Uluwatu & Tari Kecak", "Garuda Wisnu Kencana"],
    "Ubud & Gianyar": ["Monkey Forest Ubud", "Sawah Terasering Tegalalang", "Pasar Seni Ubud", "Puri Saren Ubud", "Goa Gajah", "Pura Tirta Empul", "Air Terjun Tegenungan", "Bali Zoo", "Bali Safari"],
    "Bali tengah & utara": ["Tanah Lot", "Pura Ulun Danu Beratan", "Bedugul", "Kebun Raya Bali", "Sawah Jatiluwih", "Handara Gate", "Air Terjun Sekumpul", "Pantai Lovina"],
    "Bali timur": ["Kintamani & Gunung Batur", "Desa Penglipuran", "Pura Besakih", "Pura Lempuyang", "Tirta Gangga", "Taman Ujung", "Pantai Virgin Karangasem"],
    "Nusa Penida & pulau": ["Kelingking Beach", "Broken Beach", "Angel's Billabong", "Crystal Bay", "Nusa Lembongan", "Nusa Ceningan"],
    "Belanja & kuliner": ["Pusat oleh-oleh Krisna", "Pasar Sukawati", "Joger", "Kuliner khas Bali"],
  }),
  kota("lombok", "Lombok", "Bali & Nusa Tenggara", {
    "Gili & pantai barat": ["Gili Trawangan", "Gili Meno", "Gili Air", "Pantai Senggigi", "Bukit Malimbu", "Gili Nanggu"],
    "Mandalika & Lombok selatan": ["Pantai Kuta Mandalika", "Sirkuit Mandalika", "Pantai Tanjung Aan", "Bukit Merese", "Pantai Selong Belanak", "Pantai Mawun", "Pantai Seger"],
    "Lombok timur": ["Pantai Pink Lombok", "Gili Kondo", "Gili Kapal", "Sembalun", "Bukit Pergasingan"],
    "Rinjani & air terjun": ["Gunung Rinjani", "Air Terjun Sendang Gile", "Air Terjun Tiu Kelep", "Air Terjun Benang Kelambu", "Air Terjun Benang Stokel"],
    "Budaya & kota": ["Desa Adat Sade", "Desa Sukarara", "Desa Banyumulek", "Taman Narmada", "Pura Lingsar", "Islamic Center Mataram", "Taman Mayura"],
    "Belanja & kuliner": ["Pusat oleh-oleh mutiara", "Ayam Taliwang", "Kain tenun Lombok"],
  }),
  kota("labuan-bajo", "Labuan Bajo", "Bali & Nusa Tenggara", {
    "Taman Nasional Komodo": ["Pulau Komodo", "Pulau Rinca", "Pulau Padar", "Pink Beach", "Taka Makassar", "Manta Point", "Gili Lawa", "Pulau Kalong"],
    "Pulau sekitar": ["Pulau Kanawa", "Pulau Kelor", "Pulau Bidadari", "Pulau Seraya", "Pulau Sebayur"],
    "Sekitar kota": ["Goa Batu Cermin", "Goa Rangko", "Bukit Sylvia", "Bukit Cinta", "Puncak Waringin", "Pantai Pede", "Kampung Ujung"],
    "Daratan Flores": ["Air Terjun Cunca Wulang", "Air Terjun Cunca Rami", "Desa Wae Rebo", "Desa Melo", "Sawah Lingko Cancar", "Danau Sano Nggoang"],
  }),
];

/** Kota yang tidak dikenal jatuh ke kota pertama, supaya pesan selalu punya tujuan yang sah. */
export const kotaPerjalananById = (id: string): KotaPerjalanan => kotaPerjalanan.find((k) => k.id === id) ?? (kotaPerjalanan[0] as KotaPerjalanan);
export const tujuanKotaPerjalanan = (id: string) => kotaPerjalananById(id).kelompok.flatMap((g) => g.tujuan.map((t) => t.nama));
/** Nama wilayah berurutan tanpa pengulangan, untuk mengelompokkan pilihan kota. */
export const wilayahPerjalanan = [...new Set(kotaPerjalanan.map((k) => k.wilayah))];
