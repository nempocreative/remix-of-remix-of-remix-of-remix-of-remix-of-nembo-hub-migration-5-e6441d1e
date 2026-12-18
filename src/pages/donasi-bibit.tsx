import { useState, type FormEvent } from "react";
import { HandHeart, MessageCircle, ShieldCheck, Sprout, TreePine, type LucideIcon } from "lucide-react";
import { Layout } from "@/components/layout";
import { SEO } from "@/components/seo";
import { BIBIT_CONTOH, validasiDonasi, waDonasiBaruUrl } from "@/data/donasi-bibit";
import { RAKSA_SITE_NAME, RAKSA_THEME_COLOR } from "@/lib/raksa-bumi-seo";

const LANGKAH: { Icon: LucideIcon; judul: string; isi: string }[] = [
  { Icon: Sprout, judul: "Pilih bibitnya", isi: "Jenis bibit bebas, jumlahnya bebas. Bibit semai, bibit buah, atau tanaman keras — semua diterima." },
  { Icon: HandHeart, judul: "Serahkan bibitnya", isi: "Isian formulir terkirim ke WhatsApp tim, lalu penyerahan atau penjemputan bibit diatur di sana." },
  { Icon: ShieldCheck, judul: "Disalurkan", isi: "Bibit disalurkan ke Dinas Lingkungan Hidup supaya penanamannya terarah dan tercatat." },
  { Icon: TreePine, judul: "Ditanam & dipantau", isi: "Lokasi tanam dan pertumbuhannya dipantau tim; kabarnya bisa kamu tanyakan lewat WhatsApp." },
];

export default function DonasiBibitPage() {
  const [form, setForm] = useState({ nama: "", whatsapp: "", jenisBibit: "", jumlah: "", catatan: "" });
  const [galat, setGalat] = useState<string | null>(null);
  const [waUrl, setWaUrl] = useState<string | null>(null);

  const isi = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  function kirim(e: FormEvent) {
    e.preventDefault();
    const cek = validasiDonasi(form);
    if (!cek.ok) {
      setGalat(cek.galat);
      return;
    }
    setGalat(null);
    const url = waDonasiBaruUrl(cek.data);
    setWaUrl(url);
    // Dibuka di sini, masih dalam gestur klik, supaya tidak diblokir peramban.
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <Layout>
      <SEO
        siteName={RAKSA_SITE_NAME}
        themeColor={RAKSA_THEME_COLOR}
        title="Donasi Bibit"
        description="Donasi bibit apa saja dan berapa saja untuk Raksa Bumi Garut. Bibit disalurkan ke Dinas Lingkungan Hidup dan penyerahannya diatur lewat WhatsApp."
        keywords="donasi bibit Garut, Raksa Bumi Garut, donasi pohon Garut, Dinas Lingkungan Hidup Garut"
        path="/donasi-bibit"
      />
      <div className="db-page mx-auto w-full max-w-5xl px-4 pb-28 pt-6 sm:px-6">
        <section className="db-hero">
          <p className="db-kicker">Program unggulan</p>
          <h1 className="db-judul">Donasi Bibit</h1>
          <p className="db-lede">
            Kamu donasi bibit apa saja dan berapa saja. Bibitnya disalurkan ke Dinas Lingkungan Hidup supaya ditanam di
            tempat yang tepat. Isi formulirnya, lalu penyerahan bibit diatur bersama tim lewat WhatsApp.
          </p>
          <ul className="db-badge">
            <li>Jenis bibit bebas</li>
            <li>Jumlah bebas</li>
            <li>Diatur lewat WhatsApp</li>
          </ul>
        </section>

        <section className="mt-8" aria-labelledby="langkah-title">
          <h2 id="langkah-title" className="db-subjudul">
            Alur donasinya
          </h2>
          <ul className="db-langkah">
            {LANGKAH.map(({ Icon, judul, isi: teks }) => (
              <li key={judul} className="db-langkah-kartu">
                <Icon className="h-5 w-5" aria-hidden />
                <p className="db-langkah-judul">{judul}</p>
                <p className="db-langkah-isi">{teks}</p>
              </li>
            ))}
          </ul>
        </section>


        <section className="mt-8" aria-labelledby="form-title">
          <h2 id="form-title" className="db-subjudul">
            Isi formulir donasi
          </h2>
          <p className="db-lede-kecil">
            Isian ini dibuka di WhatsApp Raksa Bumi Garut. Tekan kirim di sana, lalu tim mengatur penyerahan bibitnya.
          </p>
          <form className="db-form" onSubmit={kirim} noValidate>
            <label className="db-isi">
              <span>Nama lengkap</span>
              <input value={form.nama} onChange={isi("nama")} placeholder="Nama seperti di sertifikat" autoComplete="name" maxLength={80} />
            </label>
            <label className="db-isi">
              <span>Nomor WhatsApp</span>
              <input value={form.whatsapp} onChange={isi("whatsapp")} placeholder="0857xxxxxxx" inputMode="tel" autoComplete="tel" maxLength={20} />
            </label>
            <label className="db-isi db-lebar">
              <span>Jenis bibit</span>
              <input value={form.jenisBibit} onChange={isi("jenisBibit")} placeholder="Tulis sendiri, misal: bibit kelengkeng" maxLength={120} />
              <span className="db-chip-judul">Atau pilih cepat:</span>
              <span className="db-chip-baris">
                {BIBIT_CONTOH.map((b) => (
                  <button
                    key={b}
                    type="button"
                    className={`db-chip${form.jenisBibit === b ? " terpilih" : ""}`}
                    onClick={() => setForm((f) => ({ ...f, jenisBibit: b }))}
                  >
                    {b}
                  </button>
                ))}
              </span>
            </label>
            <label className="db-isi">
              <span>Jumlah bibit</span>
              <input value={form.jumlah} onChange={isi("jumlah")} placeholder="12" inputMode="numeric" maxLength={6} />
            </label>
            <label className="db-isi db-lebar">
              <span>Catatan (boleh kosong)</span>
              <textarea value={form.catatan} onChange={isi("catatan")} placeholder="Misal: bibitnya siap diambil akhir pekan" rows={3} maxLength={400} />
            </label>
            {galat && (
              <p className="db-galat" role="alert">
                {galat}
              </p>
            )}
            <button type="submit" className="na-btn-primary db-kirim">
              <Sprout className="h-4 w-4" aria-hidden />
              Kirim donasi ke WhatsApp
            </button>
          </form>
        </section>

        {waUrl && (
          <section className="mt-8" id="hasil-donasi" aria-labelledby="hasil-title" role="status">
            <h2 id="hasil-title" className="db-subjudul">
              Isian dibuka di WhatsApp
            </h2>
            <p className="db-lede-kecil">
              Tinggal tekan kirim di WhatsApp supaya tim langsung membacanya. Donasi belum tercatat sebelum pesannya terkirim.
            </p>
            <div className="db-aksi">
              <a className="db-tombol" href={waUrl} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-4 w-4" aria-hidden /> Buka WhatsApp lagi
              </a>
            </div>
          </section>
        )}
      </div>
    </Layout>
  );
}
