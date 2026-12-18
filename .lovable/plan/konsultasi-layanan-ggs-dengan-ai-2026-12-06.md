# Konsultasi layanan GGS dengan AI

## Yang akan dibangun
- Halaman baru **Rekomendasi Perawatan** di situs GGS, dengan pintu masuk dari menu utama.
- Pelanggan memilih Barber atau Beauty, tanggal kunjungan, lalu menjelaskan kebutuhan seperti kondisi rambut, hasil yang diinginkan, atau waktu yang tersedia.
- AI memberi maksimal tiga rekomendasi berisi layanan asli, alasan singkat, harga/durasi yang tersedia, karyawan yang sesuai, dan jam kosong pada tanggal tersebut.
- Setiap pilihan memiliki tombol **Pilih & booking**. Formulir GGS yang sudah ada terbuka dengan layanan, karyawan, tanggal, jam, dan catatan kebutuhan terisi; pelanggan kemudian menyimpan booking dan melanjutkan ke WhatsApp.
- Keadaan memuat, tidak ada jadwal, hasil tidak valid, dan layanan AI sibuk ditampilkan dengan pesan yang jelas tanpa menghilangkan isian pelanggan.

## Aturan rekomendasi
- Layanan dan harga mengikuti daftar GGS terbaru; jadwal mengikuti CMS admin terbaru, dengan daftar bawaan sebagai cadangan bila koneksi data gagal.
- Admin tidak ditawarkan sebagai karyawan. Jam yang sudah lewat, hari libur, dan jam yang tercatat penuh tidak boleh direkomendasikan.
- AI hanya memilih dari kandidat layanan, karyawan, dan jam yang disediakan server. Server memeriksa ulang seluruh ID dan jam hasil AI sebelum menampilkannya.
- Penjelasan pelanggan diperlakukan sebagai data, bukan perintah. Tidak ada diagnosis medis, janji hasil, layanan baru, atau harga karangan.
- Tidak ada booking yang dibuat otomatis oleh AI; pelanggan tetap mengisi data diri dan mengonfirmasi melalui formulir.

## Detail teknis
- Tambahkan endpoint publik khusus fitur ini yang memakai `streamResponse` melalui AI Gateway dengan model bawaan workspace `openai/gpt-6-astra` dan keluaran JSON terstruktur.
- Validasi ukuran/isian, same-origin, tanggal, serta batas permintaan per alamat jaringan untuk mencegah penyalahgunaan penggunaan AI.
- Buat modul bersama untuk menyiapkan kandidat jadwal/layanan dan memvalidasi rekomendasi; gunakan kembali `jadwal.ts`, `team-data.ts`, daftar harga, dan penyimpanan GGS yang sudah ada.
- Tambahkan komponen React serta patch build GGS agar fitur tetap ada setiap situs GGS dibangun ulang. Tambahkan gaya pink-limau yang konsisten, ukuran teks normal, dan tampilan ponsel/laptop.
- Tambahkan tes untuk ketersediaan jadwal, penolakan karyawan/layanan/jam karangan, validasi tanggal, serta pembentukan pilihan booking.
- Verifikasi dengan tes terarah, build, dan alur browser nyata: isi kebutuhan → terima rekomendasi → pilih jadwal → formulir booking terisi → simpan → tombol WhatsApp tersedia.

## Catatan
- Rekomendasi bersifat saran, bukan diagnosis atau konfirmasi reservasi.
- Fitur memakai penggunaan AI Gateway saat pelanggan meminta rekomendasi; tidak berjalan otomatis saat halaman dibuka.
