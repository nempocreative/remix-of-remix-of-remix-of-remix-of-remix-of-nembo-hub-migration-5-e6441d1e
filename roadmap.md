# Migration roadmap — Nempo.id (remix of garut-migration-hub-5)

## Migrasi ke proyek ini (2026-12-10)
- [x] Kode, media ter-track, dan pustaka disalin dari GitHub; build OK; beranda, portofolio, event, Raksa Bumi, CMS terbuka tanpa error.
- [x] Lovable Cloud aktif: 48 tabel, 12 fungsi, aturan akses, 4 folder berkas privat; isi awal bawaan dimuat.
- [x] 40 media halaman contoh diunggah ulang dari repo foto yang diberikan pemilik (lihat bagian "Setelah migrasi").
- [x] `database/restore-after-remix.sql` dijalankan di proyek hasil remix: 11 banner, 7 mitra, 12 portofolio acara, 1 event, arsip media (64 entri), konten halaman, 28 harga dasar tim. Aturan auto-grant admin (`grant_allowlisted_admin` + trigger pada konfirmasi email) dibuat ulang lewat alat database karena `psql` tidak punya izin membuat fungsi/trigger.
- [x] Remix 2026-12-11: semua tabel kosong lagi, cadangan dijalankan ulang lewat alat database dan isinya diperiksa ulang (11/7/12/1/1/1/28 baris; arsip media 64 entri, 16.502.640 byte, sidik jari cocok dengan berkas cadangan).
- [x] Admin CMS disembunyikan dari situs publik (pilihan pemilik: tetap satu proyek, tanpa tautan dari situs).
- [x] Sebutan GGS Beauty tetap sebagai mitra/portofolio (pilihan pemilik); sisa gaya dihapus, tabel kosong ditandai tidak dipakai.

## Current requests
- [x] 18 Des 2026: Hapus "tone warna" di halaman Wedding Organizer.
- [x] 18 Des 2026: Lengkapi lokasi wisata tiap kota di kartu pemesanan.
- [x] 18 Des 2026: Tiga foto kiriman pemilik dipasang di bagian upacara adat halaman Wedding Organizer.
- [x] 18 Des 2026: Kartu pemesanan beranda: tambah kota wisata lain (Jogja, Jakarta, dan kota terkenal lainnya).
- [x] 18 Des 2026: Nama komunitas diganti menjadi "Nempo Community × Kala Muda" di semua tempat; nama menu cukup "Community".
- [x] 18 Des 2026: Kartu promo "Layanan Pertama" di beranda: bukan diskon 50%, ganti "akan ada potongan harga menarik".
- [x] 18 Des 2026: Pesan WhatsApp dari form Family Gathering, City Tour, dan Trip disusun rapi.
- [x] 18 Des 2026: Teks pengantar "Kumpul keluarga besar, kantor, atau komunitas..." dihapus dari halaman Family Gathering.
- [x] 18 Des 2026: Uji presisi form perjalanan (beranda + Family Gathering) di banyak ukuran layar.
- [x] 18 Des 2026: Isian data di atas halaman Family Gathering disamakan gayanya dengan kartu pemesanan beranda; foto atas diperpendek.
- [x] 18 Des 2026: Kartu pemesanan beranda: tiga jenis perjalanan dibedakan isiannya, destinasi dipilih lewat dropdown, dan pilihan menginap (hotel, vila, homestay).
- [x] 18 Des 2026: Kartu pemesanan beranda dipercantik; jumlah peserta diisi lewat lembar Dewasa/Anak/Balita seperti di halaman Family Gathering.
- [x] 18 Des 2026: Kartu di beranda diganti kartu pemesanan perjalanan ala Traveloka: pilih jenis (Family Gathering, City Tour, Trip), kota, tanggal, jumlah peserta, lalu langsung ke WhatsApp. Tanpa judul dan kalimat pengantar di atas kartu (permintaan pemilik); letaknya di atas menu, tepat di bawah kolom pencarian. Destinasi bisa dipilih lebih dari satu dan ada isian "Lainnya".
- [x] 18 Des 2026: Tanggal pulang Family Gathering tetap tampil dan tersimpan saat tanggal diubah di HP (kolom pulang tidak lagi dikunci; berangkat dan pulang saling menyesuaikan).
- [x] 18 Des 2026: Kartu jadwal Family Gathering di beranda (contoh acara 2 Hari 1 Malam per kota, tombol ke halaman paket), di bawah Wisata Jeep.
- [x] 16 Des 2026: Tulisan banner GGS di beranda dikecilkan agar tidak menutupi wajah di foto (di ponsel keterangannya diringkas menjadi kode promo); foto lama kursi pink dihapus.
- [x] 16 Des 2026: Banner di halaman promo GGS diganti foto pelajar/mahasiswa yang berbeda dari banner beranda.
- [x] 16 Des 2026: Tulisan banner utama GGS menjadi "Diskon 30% treatment GGS Beauty untuk pelajar dan mahasiswa".
- [x] 16 Des 2026: Banner utama GGS di beranda memakai foto pelajar SMA dan mahasiswa Indonesia (cewek dan cowok) sedang treatment.
- [x] 16 Des 2026: Nomor rekening dihapus dari halaman Pesanan; hanya tertulis di teks pesanan yang terkirim ke WhatsApp.
- [x] 16 Des 2026: Banner jeep di halaman Tour and Travel memakai dua foto rombongan dari pemilik (berdampingan di layar lebar, satu foto di ponsel); foto konvoi lama dihapus.
- [x] 16 Des 2026: Foto keenam card Wisata Jeep (beranda + Tour and Travel) diganti foto rombongan dari pemilik.
- [x] 16 Des 2026: Halaman Pesanan (/pesanan) menggantikan pop up formulir GGS; menu bawah Portofolio diganti Pesanan.
- [x] 16 Des 2026: Daftar harga promo GGS dipisah dua tab besar: Cewek (GGS Beauty) dan Cowok (GGS Barber), masing-masing dengan kategorinya.
- [x] 16 Des 2026: Halaman promo GGS dirapikan di semua ukuran layar; pesan WhatsApp reservasi disusun baku (Data Pemesan, Treatment, Promo).
- [x] 16 Des 2026: Pesan promo GGS lewat formulir; treatment barber terkirim ke WhatsApp GGS Barber, treatment salon ke GGS Beauty, kode promo ikut otomatis.
- [x] 16 Des 2026: Percantik bagian Nempo × GGS Beauty (banner beranda + halaman promo): warna pink-hitam seperti poster GGS, tanpa ikon bintang, bagian bawah halaman disamakan desainnya.
- [x] 16 Des 2026: Promo GGS Beauty jadi banner nomor 1 di carousel beranda (kartu di bawah menu dipindah ke sana); hilang sendiri setelah promo berakhir.
- [x] 16 Des 2026: Halaman promo GGS Beauty memakai daftar harga asli GGS (diskon 30% treatment tertentu, 14–31 Des 2026).
- [x] 16 Des 2026: Halaman promo GGS Beauty (/promo-ggs-beauty): kode GGSXNEMPO, diskon 20%, berlaku sampai 31 Des 2026, tombol pesan WhatsApp. Daftar treatment dan harga masih contoh, menunggu data dari pemilik.
- [x] 16 Des 2026: Kolom pencarian hanya menampilkan ucapan Natal & Tahun Baru selama musimnya; contoh layanan kembali setelah musim usai.
- [x] 16 Des 2026: Salju dihaluskan: jatuh lurus dengan ayunan lembut, muncul dan hilang perlahan, lebih pelan.
- [x] 16 Des 2026: Ucapan Natal dipindah ke kolom pencarian beranda (diketik sebagai teks pertama, warna emas); kartu besar dan pita di bawah menu grid dihapus.
- [x] 16 Des 2026: Migrasi ke proyek baru: kode, media, dan pustaka disalin dari GitHub; halaman utama diuji di pratinjau.
- [x] 13 Des 2026: Keamanan: header pengaman kini terpasang di semua respons, pintasan inspeksi Mac/Firefox ikut diblokir, pustaka bercelah diperbarui dan xlsx + @vercel/blob yang tidak dipakai dibuang.
- [x] 13 Des 2026: Halaman komunitas: isi ruang kosong bagian "Datang dengan rasa ingin tahu" dan betulkan potongan foto anggota.
- [x] 11 Des 2026: Hapus dua berkas yang tidak dipakai situs setelah pemeriksaan rujukan: PDF proposal Midnight Mystery dan video nail art; mengurangi berkas sekitar 4,4 MB tanpa mengubah halaman.
- [x] 11 Des 2026: Kecilkan berkas gambar, audio, dan video yang berat: audio 128 kbps tanpa sampul, gambar >60KB dipadatkan, video yearbook CRF30; public 55MB -> 44MB.
- [x] 11 Des 2026: Perbaiki halaman Nempo Community yang masih berantakan: latar bagian dibuat menyambung (gradasi, tidak ada garis krem mendadak), jarak antar bagian diperketat, slider kegiatan diperkecil, dan tombol mengambang hanya ikon di ponsel (170px -> 50px).
- [x] 11 Des 2026: 64 penunjuk gambar arsip (menunjuk penyimpanan proyek lama, tidak dipakai kode) dan daftar arsip media dihapus; berkas gambar aslinya tetap di `src/assets/`. Seluruh 48 tabel database, fungsi, dan 4 folder berkas kosong dihapus; berkas skema/seed `database/` dan `scripts/external-db` yang tidak dipakai ikut dihapus.
- [x] Lengkapi syarat Nempo Community untuk SMK, Kuliah, dan Fresh graduate; aturan kerja sama, tanggung jawab, komunikasi, etika, belajar, serta sertifikat setelah minimal 6 bulan aktif tampil di pendaftaran dan komunitas.
- [x] Tambahkan pilihan wilayah Nempo Community pada formulir bersama: Bandung, Bogor, Tasikmalaya, Sumedang, Sukabumi, Cianjur; pilihan ikut ke pesan WhatsApp.
- [x] Tambahkan jenjang karir Nempo Community setelah 6 bulan (Anggota → Anggota Aktif → Koordinator Divisi/Wilayah → Core Team) di halaman pendaftaran dan komunitas; nama jenjang dan aturannya buatan tim, masih bisa diubah pemilik.
- [x] Tambahkan minat "Public Relation" pada pilihan minat komunitas: formulir, kartu halaman komunitas, dan pesan WhatsApp.
- [x] Halaman komunitas dibuat lebih menarik (tahap pertama): slot kosong di baris terakhir kartu minat diisi kartu "Minatmu belum ada di daftar?", kartu "Cara Ikut" diberi ikon dan garis warna, angka di atas diganti kartu kecil, dan kartu jenjang karir diberi warna per jenjang dengan waktu di baris sendiri.
- [x] Ganti nama Kalamuda Community menjadi Nempo Community pada beranda, komunitas, pendaftaran, label kegiatan, judul halaman, dan pesan WhatsApp; foto dan alamat akun tetap.
- [x] Slider Paket Digital Usahamu terus otomatis setelah disentuh, digeser, difokuskan, atau dipilih titiknya; berulang dari Menu PDF ke Link Bio.
- [x] Ubah kartu Paket Digital Usahamu menjadi etalase mini: gambar contoh utuh, harga di samping, tiga manfaat utama, dan tombol Pesan/Preview sejajar; tetap ringkas di HP.
- [x] Berikan ide tampilan paket digital yang lebih kreatif: etalase mini (rekomendasi), tiket paket, atau katalog geser; belum mengubah desain.
- [x] Mulai paket digital dari Link Bio setiap refresh; pergeseran otomatis hanya berjalan ketika kartu terlihat.
- [x] Keluarkan muatan admin CMS dari situs publik dan putuskan jalur login tim ke admin; rute admin/CMS dihapus, alamatnya 404, impor admin dari login tim dan pemindaian gaya admin dihentikan. Pratinjau yang sedang berjalan masih menyimpan tautan CSS lama pada manifest sementara; tidak ada impor CSS admin pada kode terbaru.
- [x] Samakan tampilan depan kartu preview Menu PDF dengan Link Bio dan Menu Digital di beranda.
- [x] Naikkan Segera Hadir tepat di bawah Kenal Lebih Dekat (urutan 11, 12, 13 untuk pengenalan, acara, paket digital).
- [x] Paskan gambar depan Dapur Ambu pada makanan, bukan tulisan sampul yang terpotong; klik gambar membuka empat halaman Menu PDF dan Kembali berfungsi.
- [ ] Sesuaikan harga Link Bio dengan acuan Linktree, tambah tahunan lebih hemat, dan Menu Digital sedikit lebih mahal. Menunggu pilihan harga pengguna; harga lama belum diubah.
- [x] Bedakan aksen warna setiap kartu paket.
- [x] Pasang rusa pada shape ikon judul Paket Digital Usahamu, tanpa rusa di preview.
- [x] Masukkan preview Menu Digital dan Menu PDF bersama Link Bio.
- [x] Percantik judul kartu dan samakan kartu Menu Digital dengan dua paket lainnya.
- [x] Cocokkan isi paket dengan fitur yang terlihat di preview, tanpa klaim tambahan.
- [x] Perbaiki 404 ketiga preview pada tampilan Nempo yang terlihat di tangkapan layar.
- [x] Aktifkan tautan preview Link Bio dari GitHub di kartu dan layanan digital.
- [x] Hapus ikon di atas kartu paket digital.
- [x] Hilangkan kotak bersarang di kartu harga; cuplikan preview menyatu dengan kartu paket.
- [x] Menu Digital adalah situs menu tanpa barcode/QR; sesuaikan ikon dan penawaran.
- [x] Sesuaikan cuplikan depan Menu PDF dengan frame dan identitas usaha seperti Kopi Karsa.
- [x] Batasi cahaya berjalan hanya di border kartu dengan warna berbeda, tanpa menyapu isi.
- [x] Pasang cuplikan preview asli GitHub pada tiap kartu, terhubung ke halaman preview masing-masing.
- [x] Hapus kalimat Belum tahu yang paling cocok dari bagian paket.
- [x] Percantik kartu paket dengan bingkai bergerak dan judul bergaya Segera Hadir.
- [x] Periksa repo preview yang diberikan, usulkan harga Menu PDF, dan tambahkan halaman khusus preview dari penawaran.
- [x] Tampilkan penawaran inti berharga Link Bio, Menu Digital, dan Menu PDF di bawah Kenal Lebih Dekat; jangan ulangi grid menu layanan.
- [x] Perbarui Kenal Lebih Dekat dan audit semua halaman: ganti Organizer sebagai nama perusahaan menjadi Creative Company, pertahankan nama layanan EO/WO.
- [x] Pindahkan Crew dari beranda ke Kalamuda Community; ponsel/laptop menampilkan semua foto tanpa error.
- [x] Samakan ikon menu Rekomendasi: ganti gambar rambut bawaan dengan ikon khusus yang serasi dengan ikon menu GGS lain dan verifikasi di ponsel/laptop.
- [x] Pastikan admin GGS cepat dan tidak berputar lama: semua menu preview diuji; 5 karyawan Barber dan 8 Beauty beserta foto/jadwal tampil, poin benar, dan status penyimpanan menunjukkan 3 pengaturan tanpa booking/transaksi. Pembacaan admin memakai cache singkat dan satu percobaan ulang, status hanya menghitung metadata, serta CMS bawaan tampil dalam 2,7 detik saat koneksi sengaja digagalkan. Pemilik memilih Vercel Blob terpisah; pembuatan Blob Production dan pemulihan backup tetap pada tugas deploy di bawah.
- [x] Tambahkan konsultasi AI GGS: pelanggan menjelaskan kebutuhan, memilih studio/tanggal, lalu menerima rekomendasi layanan serta karyawan yang benar-benar tersedia; pilihan dapat diteruskan ke formulir booking dan WhatsApp. Gunakan AI Gateway, data layanan/jadwal CMS terbaru, validasi hasil di server, dan pembatasan permintaan publik.
- [x] Bersihkan cache dan sumber tampilan lama: seluruh HTML SSR, halaman GGS/Garut Beans, dan respons data GGS kini memakai `no-store` untuk browser serta cache Vercel; aset ber-hash tetap cacheable. 16 tes lulus; browser memastikan beranda, tim GGS, 13 jadwal dan 18 diskon terbaru tampil tanpa error. Data yang baru dipulihkan tidak dihapus. Perubahan berlaku di Vercel setelah commit terkirim dan redeploy.
- [x] Lanjutkan migrasi semua data yang tersedia: 11 banner, 7 mitra, 12 portofolio, 1 acara, 3 pengaturan GGS (13 jadwal karyawan, 18 diskon, layanan), 40 harga tim, 1 paket tim, konten halaman dan arsip media dipulihkan pada 2026-12-06. Login admin GGS dibuka; 5 karyawan Barber dan 8 Beauty beserta foto/jadwal tampil, halaman tim publik cocok, beranda/portofolio/GGS tanpa error atau foto rusak. Data akun, transaksi, booking, atau perubahan admin lama tetap memerlukan backup asli; pemilik mengonfirmasi nama/foto karyawan memang tertanam di frontend.
- [x] Remove all star icons from the GGS WhatsApp popup; browser checks at 390/1280px confirm no stars and working hide/reopen.
- [x] Audit Vercel readiness (2026-12-06): all 889 local photos/icons are tracked, decode successfully, and all 24 archive pointers have bundled originals; eight public/GGS pages at 390/1280px load their images without runtime errors. 208 GGS/archive tests and 24 focused media/storage tests pass; preview build OK.
      Live Vercel deployment remains unverified: no deployment access or current URL supplied. GitHub contains code/media, not current Cloud records. Preview has 3 GGS settings and 0 sales; a new private Blob store starts empty and needs an admin Backup data export/restore to preserve settings and booking data. Whole-site Nempo database access must be configured separately; Blob only replaces GGS storage. RAKSA_SITE_PASSWORD is absent in preview. No data was changed, deleted, or moved during this audit.

## Done
- [x] Code migrated: routes, components, apps, assets, styles
- [x] Lovable Cloud enabled; 24 content tables created with row-level security and access grants
- [x] Missing tables created: `database/missing-tables.sql` (team identity, team workspace,
      client packages, worksheet settings/backups, page content, portfolio events,
      lomba registrations, donations, studio CMS/sales, rate-limit hits) — 33 public tables now
- [x] Missing database functions created: `hidden_portfolio_event_keys`, `is_team_manager`,
      `mask_nama`, `cek_donasi_bibit`, `peringkat_donasi_bibit`, `ringkasan_donasi_bibit`,
      `team_worksheet_snapshot`, `create_team_worksheet_backup`, `restore_team_worksheet_backup`,
      `ggs_receive_booking`, `open_team_client_package`
- [x] Build clean: `build OK` after the schema and generated types were regenerated
- [x] Admin CMS account works — signing in at /admin provisions it and opens the dashboard
- [x] Public pages open: home, /wedding-invitation, /lomba, /garut-beans, /team (login screen)

## Open
- [x] Audit bundled visitor content and embedded GGS media; restore missing GGS schedule/promos,
      banners, partners, portfolio, events, Tour and Travel and 51 team price rows without overwriting edits.
- [x] Convert 85 GGS photos/icons to WebP (photo payload 6,694 KB -> 3,244 KB),
      preserve JPEG/PNG fallbacks and PNG device/print icons; no broken images in mobile/tablet checks.
- [x] Move the app download offer directly above shared footers; installation instructions expand inline.
- [x] Extend old-browser support with observer and secure ID polyfills and viewport/clip fallbacks;
      GGS tested with missing observers and blocked WebP. Actual antique hardware remains unverified.
- [x] GGS home service cards embed the bundled pricelists; verified 8 cards per studio,
      photos, prices and booking forms on tablet/mobile, including failed service requests.
1. [x] Load bundled content: `database/site-content-seed.sql`, `database/team-base-prices-content.sql`,
      `database/tour-travel-content.sql`, `database/restore-after-remix.sql`
2. [x] Create the storage buckets the app writes to: `yearbook-moments`, `team-documents`,
      `event-posters`, `lomba-pendaftaran`
3. [x] Team workspace sign-in at /team verified end to end — it now opens the workspace
      (Anggota, Tugas, KPI, Dokumen, Diskusi, Acara, Penggajian, Data diri, Sertifikat,
      Penyusunan Paket, Cadangan) with no console or network errors
4. [x] Restore GGS admin login information and CMS defaults; verified login, 13 staff schedules,
      18 discounts, both studio price lists, all admin menus, and the small-screen login screen.
      The public published site is not available yet, so the final deployed address remains unchecked.
5. [x] Owner confirmed empty content is intentional; do not restore seed rows merely because tables are empty.
      Old production records/accounts are optional and only imported if a backup is supplied later.
5a. [x] GGS admin login uses a browser-session cookie with no persistent expiry; password is required again
      after the browser closes. Unit test and real browser close/reopen flow passed with no runtime errors.
6. [ ] Publish all currently embedded data and system configuration to the live web (owner requested); keep intentionally empty content empty.
      Blocked: the publish request was declined, so no live deployment was performed.
7. [ ] Verify on the owner's actual old tablet after publishing (model/browser unknown; physical device unavailable here).

## Verified this session
- GGS admin CMS at `/ggs-hair-studio/admin` opens, the built-in password logs in, and the
  dashboard (Kasir, Booking, Karyawan, Transaksi, Diskon, Layanan, Backup) renders with no console errors.
  Entry points confirmed visible on tablet and phone: header icon `aria-label="Login admin"` and the footer "Admin" link.
8. [x] Admin logins (GGS CMS, Raksa Bumi) and the booking endpoint no longer require the Lovable-only key:
      `kunciRuntime()` falls back to `APP_SESSION_SECRET`, then the backend service key, so a Vercel deploy works.
      The owner's Vercel project still needs the backend URL/keys set and the new code pushed (cannot be done from here).
9. [x] External Supabase setup scripts for the WHOLE database (owner request, not only GGS): schema, functions,
      access rules, storage buckets and bundled seed content, committed to the repo so they travel with the GitHub connection.
      Done: `database/external/01-schema.sql` + `02-seed.sql`, `scripts/external-db/apply.sh`, GitHub workflow `Setup database`.
      Verified on an empty PostgreSQL 16 with Supabase stand-ins: applied twice without errors, structure identical to the running
      database (48 tables, 13 functions, 88 access rules). Not run against the owner's real Supabase (no access).
10. [x] Repaired what the remix left behind: 24 media files re-uploaded into this project's own storage
      (every address serves again), the missing schema baseline records rebuilt in `docs/schema-baseline/`
      from the running database, the admin role grant trigger restored, the "Aktifkan akun" entry put back
      on the CMS sign-in screen, and public read rights on site settings and partnership proposals taken back.
      Full suite green: 1238 passed, 1 skipped (the site password rule needs that secret present).

## Remix (new empty database)
- [x] Tables, keys, indexes (migration 0000_nempo_tables)
- [x] Confirmed 13 database functions; restored verified-email admin auto-grant trigger.
- [x] Restored 86 public-table policies, 2 storage policies, scoped table grants, and team person_id indexes.
- [x] Kept intentionally empty content empty; bundled seed files were not loaded.
- [x] Enabled email/password sign-in; shared admin and team accounts provisioned through the existing login flows.
- [x] Home, /admin, and /team opened in the browser; both sign-ins reached their workspaces without runtime errors.
- [x] Regenerated external setup SQL from the connected database catalog.
- [x] Compare the team page with https://www.nempogarut.com/team and correct deployment-specific differences that can be reproduced; deployed desktop/phone look checks pass.

## Simple GGS storage for GitHub + Vercel
- [x] Removed EO package-price note and verified at 390/890/1280px; existing deployed-site desktop/phone checks passed. New EO removal reaches Vercel after owner redeploys.
- [x] Updated the confirmed Piping portrait to long sleeves, compositing only the sleeves to preserve her original face and photo layout; rebuilt GGS and verified the image loads on home and /our-team at 390/1280px without runtime errors. Vercel receives it on redeploy.
- [x] Owner clarified this migration only needs the appearance and system; old-data and account recovery are out of scope, and transaction records remain empty.
- [x] Remove the technical server-configuration warning from GGS admin.
- [x] Add private Vercel storage for GGS settings, bookings, transactions, and backups without the old database credentials.
- [x] Keep existing Lovable Cloud data available; never overwrite it or silently store only on one device.
- [x] Verified GGS login, booking save/read after reload, public settings privacy, and deletion on tablet and phone against Cloud; 203 GGS tests passed, including the Blob driver, backup-date handling, and public-booking rate limit.
- [x] Audited 38 public routes on preview and www.nempogarut.com, plus loaded-state rechecks, main admin/team sign-ins, and every GGS data menu. Preview pages and workspaces open without runtime errors; password gates are intentional. The live site still runs the old deployment and shows the removed GGS warning until redeploy. Content tables remain intentionally empty, while bundled GGS services/schedules are visible.

- [x] Hapus seluruh web GGS (halaman, admin, foto, server, data). Tabel GGS kosong masih ada, ditandai tidak dipakai.

## Setelah migrasi (Des 2026)
- [x] Admin CMS disembunyikan: tautan "Nempo Admin" dihapus dari halaman login tim; admin hanya dibuka lewat alamat `/admin` (dan `/cms` lama), keduanya tidak diindeks mesin pencari.
- [x] 40 media contoh (Link Bio, Menu Digital, Menu PDF) diunggah ulang dari repo `nasution-migration-4`; PDF contoh Dapur Ambu memakai berkas `contoh-buku-menu-sunda.pdf` (isi sama, ukuran berkas berbeda).
- [x] Sisa teknis GGS: gaya tak terpakai dihapus; tiga tabel GGS kosong ditandai DEPRECATED (penghapusan tabel diblokir izin proyek). Mitra/portofolio GGS Beauty tetap tampil atas pilihan pemilik.
- [x] "Paket digital usahamu" di beranda: dijadikan carousel otomatis satu baris seperti bagian lain, rapi/presisi di semua ukuran layar.
- [x] Tombol "Login" dihapus dari menu atas web (halaman /team tetap bisa dibuka lewat alamat langsung).
- [x] Paket digital: dua kartu penuh per slide di HP/tablet (tanpa kartu terpotong), kartu ketiga di slide berikutnya.
- [x] Tombol Putar/Jeda di carousel paket digital dihapus; titik penanda tidak lagi menghentikan pergeseran otomatis.
- [x] Paket digital: satu kartu penuh per slide di HP, dua di tablet, tiga di layar lebar (pilihan pemilik).
- [x] Menu PDF: Rp250.000 untuk 3 lembar, lembar tambahan Rp100.000 (pilihan pemilik).
- [x] Tanam media layanan digital beranda + halaman preview ke dalam repo (berkas asli di samping pointer, kode memakai berkas asli) supaya tidak hilang saat di-remix.
- [ ] Pengguna melaporkan halaman preview masih 404; tidak bisa direproduksi (tombol Lihat Preview, gambar kartu, dan alamat langsung /preview/* terbuka normal). Menunggu keterangan pengguna: tombol/alamat mana.
- [x] Preview hanya bisa dibuka, tidak bisa diunduh (hapus tombol unduh PDF di preview Menu PDF).
- [x] Tombol Kembali di preview dilaporkan tidak terlihat; periksa dan perjelas.
- [x] Preview Menu PDF dilaporkan tidak sesuai / tidak menampilkan halaman penuh; periksa di beranda dan di halaman preview.
- [x] Sesuaikan halaman preview dengan ukuran layar handphone (halaman Menu PDF tampil penuh tanpa terpotong).
- [x] Video di preview Link Bio tidak presisi di bingkainya; tombol bagikan juga perlu dibenarkan.
- [x] Preview Menu PDF: semua halaman berurutan ke bawah (digulir), tanpa tab angka.
- [x] Sesuaikan preview Menu Digital: tombol pesan terbaca, tab bab mengikuti posisi gulir.
- [x] Hapus teks keterangan "Nama usaha, menu, dan harga makanan hanya contoh…" dari preview Menu PDF.
- [x] Gambar preview pada kartu Paket Digital dibuat berbentuk HP (bingkai, notch, garis bawah) dan memotong sisa halaman berikutnya; kartu HP 375px -> 391px.
- [x] Kotak Paket Digital Usahamu dipadatkan lagi: kartu HP 575px -> 493px (bagian 798px -> 716px); gambar preview yang pipih diganti potret halaman contoh selebar layar HP di samping keterangan, dan ketiganya dicatat di arsip media (64 berkas).
- [x] Kotak Paket Digital Usahamu dipadatkan: tinggi bagian di HP 1029px -> 798px, kartu 575px, teks tetap terbaca dan harga/tombol sejajar di tiga kartu.
- [x] Tambahkan file preview ke arsip cadangan media: 61 berkas tercatat (termasuk 42 media preview) di `src/data/media-archive.json`, seed pemulihan, dan tabel `media_archive`.

## Penghapusan admin (11 Des 2026)
- [x] Hapus admin CMS (kode `src/apps/cms`, akun admin bawaan) dan tanam penawaran klien Tour & Travel di situs tanpa database.
- [x] Hapus halaman Nempo Team (/team) beserta kode dan tesnya (pilihan pemilik); alamat /team kini 404.
- [x] Formulir komunitas dan kerja sama: hanya ke WhatsApp, arsip database dihentikan (pilihan pemilik); dua tabelnya ditutup.
- [x] Semua formulir ke WhatsApp (pilihan pemilik): pendaftaran lomba, donasi bibit, dan kiriman foto yearbook berhenti memakai database; cek progres, sertifikat, dan papan peringkat donasi ikut dihapus. Tabelnya ditutup, belum dihapus (izin).
- [x] Hapus fitur beli tiket event (halaman checkout dan cek tiket, tombol pesan tiket) — pilihan pemilik.
- [x] Portofolio event: pemilik menyebut isinya link Instagram tertanam; cabut pembacaan database-nya.
- [x] Lepas seluruh situs dari database (pilihan pemilik): banner, mitra, event, konten halaman dibaca dari isi tertanam saja.

## Halaman komunitas (12 Des 2026)
- [x] Ikon berang-berang di kartu "Siapa yang bisa daftar" diganti rusa.
- [x] Banner atas halaman komunitas diringkas: satu kalimat, satu tombol, tanpa kotak angka dan label di atas foto.
- [x] Teks berjalan halaman komunitas dipercantik: latar gradasi, huruf lebih besar dua warna, pemisah titik kecil (pemilik tidak mau ikon bintang), tepi memudar.
- [x] Pilihan wilayah formulir komunitas: seluruh Jawa Barat, kota dan kabupaten bernama sama digabung (21 pilihan).
- [x] Dropdown wilayah formulir komunitas: posisi tepat di bawah kotak, selebar kotak, tinggi dibatasi.
- [x] Pilihan wilayah: Bandung satu pilihan; hanya wilayah yang dibuka (Bandung, Garut, Tasikmalaya, Bogor) bisa dipilih, sisanya tampil sebagai belum dibuka.
- [x] Nama "Nempo + wilayah" berganti halus (saling melebur) di bagian atas semua halaman.
- [x] Halaman recruitment dipercantik: banner ungu–merah muda dengan wilayah yang dibuka, kartu manfaat dua kolom, formulir tanpa bingkai ganda.
- [x] Halaman Pesanan: tambah treatment di tempat dan hapus pesanan (satu per satu / semua)
- [x] Halaman Pesanan: pesanan dan riwayat pesanan terkirim tetap tersimpan di browser yang sama sampai dibersihkan
- [x] Banner utama beranda: hapus teks kecil di bawah Instagram (mis. "Nempo × GGS Beauty", "Pendaftaran dibuka")
- [x] Halaman Pesanan: ringkasan total seperti checkout + rekening BCA (1483026009 a.n. IMEL AMELIA) di halaman dan pesan WhatsApp
- [x] Halaman Pesanan: catatan bahwa total harga disesuaikan dan dikonfirmasi admin kasir (halaman + pesan WhatsApp)
- [x] Halaman Pesanan: tanpa total bila ada harga rentang, diganti tulisan harga ditotalkan admin
- [x] Formulir Pesanan: nomor WhatsApp, jenis kelamin, status umum/pelajar/mahasiswa, keterangan lain
- [x] Formulir Pesanan: nomor induk pelajar / nomor identitas mahasiswa bila status pelajar atau mahasiswa
- [x] 16 Des 2026: Menu Client Access diganti menjadi Promo (membuka halaman promo GGS).
- [x] 16 Des 2026: Promo GGS dimasukkan ke notifikasi (hanya selama promo berlaku).
- [x] 17 Des 2026: Menu Promo membuka halaman pilihan brand mitra (penjelasan brand) sebelum halaman promonya.
- [x] 17 Des 2026: Halaman GGS: hapus kata-kata "bayar penuh di muka".
- [x] 17 Des 2026: Halaman GGS: pisahkan Bundling Package dari treatment anak (tab sendiri-sendiri).
- [x] 17 Des 2026: Formulir Pesanan: kolom nomor induk pelajar/mahasiswa dihapus (halaman + pesan WhatsApp).
- [x] 18 Des 2026: Paket Family Gathering Garut City Tour dengan pilihan tujuan, dikirim ke WhatsApp; menu dan halaman sendiri (/family-gathering) di kotak menu beranda.
- [x] 18 Des 2026: Kolom data rombongan (Family Gathering) dan kolom formulir di Tour and Travel dibuat presisi di semua layar.
- [x] 18 Des 2026: Family Gathering: pelanggan memilih kota (Garut, Bandung, Bogor), tujuan mengikuti kota.
- [x] 18 Des 2026: Halaman Family Gathering dipercantik (pembuka, langkah, fasilitas, tiket rencana).
- [x] 18 Des 2026: Family Gathering: pilih kota langsung di bagian paling atas halaman seperti aplikasi travel (kotak cari).
- [x] 18 Des 2026: Family Gathering: bagian "Semua sudah diurus" jadi slider geser ke samping, berjalan otomatis dan bisa disentuh.
- [x] 18 Des 2026: Family Gathering: tampilan dibuat seperti contoh gambar kiriman pemilik (IMG_6472, IMG_6473).
- [x] 18 Des 2026: Family Gathering: pilihan tempat di Garut diperbanyak.
- [x] 18 Des 2026: Family Gathering: pilihan tempat di Bandung diperbanyak.
- [x] 18 Des 2026: Kartu pemesanan beranda dibuat ringkas dan terang supaya menyatu dengan beranda (tanpa foto latar besar).
- [x] Hapus kata "vendor" di halaman wedding
- [x] Formulir wedding dibuat seperti kartu pemesanan travel
- [x] Slide upacara adat di banner utama beranda
- [x] Formulir seperti kartu travel di halaman Event Organizer
- [x] Formulir EO menanyakan mau acara apa dan bentuk kolaborasinya
- [x] Foto jeep dan wisata Tour and Travel diganti karikatur dari foto aslinya (11 foto)
- [x] Karikatur dipasang ke kartu Tour and Travel di beranda dan foto Family Gathering, menggantikan foto lama
- [x] Sampul Momen Digital di beranda diganti karikatur seperti foto Tour and Travel
- [x] Karikatur dibuat lebih ringan untuk koneksi seluler dan gambar yang tidak dipakai dihapus
- [x] Kartu pesan beranda: pilihan Jeep di samping Family Gathering, City Tour, Trip; Jeep pilih kota dulu lalu rutenya
