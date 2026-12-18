import { useState } from "react";
import { ArrowDown, Check, Clock, Copy, Instagram, MessageCircle } from "lucide-react";
import ggsBannerImage from "@/assets/home-services/ggs-promo-mahasiswa-nail-barber.webp";
import { Layout } from "@/components/layout";
import { SEO } from "@/components/seo";
import { tambahPesananGgs } from "@/hooks/use-ggs-cart";
import { useLocation } from "@/lib/wouter";
import {
  GGS_PROMO_BERLAKU_SAMPAI,
  GGS_PROMO_DISKON_PERSEN,
  GGS_PROMO_KODE,
  GGS_PROMO_PERIODE,
  GGS_PROMO_SYARAT,
  GGS_STUDIO,
  hargaNormalGgs,
  hargaPromoGgsTeks,
  promoGgsAktif,
  kategoriStudioGgs,
  kunciTreatmentGgs,
  type GgsStudioId,
} from "@/data/ggs-beauty-promo";

const LANGKAH = [
  { judul: "Pilih treatment", isi: "Tekan tombol pesan, treatment masuk ke halaman Pesanan." },
  { judul: "Isi formulir di Pesanan", isi: `Nama, tanggal, dan jam. Kode ${GGS_PROMO_KODE} sudah terisi otomatis.` },
  { judul: "Kirim ke WhatsApp GGS", isi: "Treatment salon terkirim ke GGS Beauty, treatment barber ke GGS Barber." },
];

export default function PromoGgsBeautyPage() {
  const aktif = promoGgsAktif(new Date());
  const [tersalin, setTersalin] = useState(false);
  const [studio, setStudio] = useState<GgsStudioId>("beauty");
  const [tab, setTab] = useState("");
  const [, navigate] = useLocation();
  const daftarKategori = kategoriStudioGgs(studio);
  const kategori = daftarKategori.find((k) => k.id === tab) ?? daftarKategori[0];

  const salinKode = () => {
    void navigator.clipboard?.writeText(GGS_PROMO_KODE).then(() => {
      setTersalin(true);
      window.setTimeout(() => setTersalin(false), 2000);
    });
  };

  return (
    <Layout>
      <SEO
        title="Promo Nataru GGS Beauty — Diskon 30% lewat Nempo.id"
        description={`Pesan treatment GGS Beauty lewat Nempo dan dapatkan diskon ${GGS_PROMO_DISKON_PERSEN}% untuk treatment tertentu dengan kode ${GGS_PROMO_KODE}. Berlaku sampai ${GGS_PROMO_BERLAKU_SAMPAI}.`}
        keywords="promo GGS Beauty, promo Nataru, salon Garut, nail art, creambath, massage, barber"
        path="/promo-ggs-beauty"
      />
      <main className="ggs-page">
        <section className="ggs-hero">
          <img src={ggsBannerImage} alt="" width={1280} height={720} fetchPriority="high" decoding="async" className="ggs-hero-photo" />
          <div className="ggs-hero-inner">
            <p className="ggs-brand" aria-label="Nempo bersama GGS Beauty dan Barber">
              <span className="ggs-brand-nempo">Nempo</span>
              <span className="ggs-brand-x" aria-hidden="true">×</span>
              <span className="ggs-brand-script">Beauty</span>
              <span className="ggs-brand-x" aria-hidden="true">×</span>
              <span className="ggs-brand-script ggs-brand-barber">Barber</span>
            </p>
            <p className="ggs-ribbon">Natal &amp; Tahun Baru · {GGS_PROMO_PERIODE}</p>
            <h1 className="ggs-title">
              Promo Nataru GGS, <span className="ggs-title-pink">hemat {GGS_PROMO_DISKON_PERSEN}%</span> lewat Nempo
            </h1>

            <div className="ggs-deal">
              <div className="ggs-deal-off">
                <span className="ggs-deal-label">Diskon</span>
                <span className="ggs-deal-num">{GGS_PROMO_DISKON_PERSEN}%</span>
              </div>
              <div className="ggs-deal-terms">
                <p className="ggs-deal-head">Treatment tertentu</p>
                <ul>
                  {GGS_PROMO_SYARAT.map((x) => <li key={x}>{x}</li>)}
                </ul>
              </div>
            </div>

            <div className="ggs-ticket">
              <div className="min-w-0">
                <p className="ggs-ticket-label">Kode promo</p>
                <p className="ggs-ticket-code">{GGS_PROMO_KODE}</p>
              </div>
              <button type="button" onClick={salinKode} className="ggs-copy" aria-live="polite">
                {tersalin ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
                {tersalin ? "Tersalin" : "Salin"}
              </button>
            </div>
            <div className="ggs-hero-foot">
              <p className="ggs-valid" data-aktif={aktif}>
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {aktif ? `Berlaku sampai ${GGS_PROMO_BERLAKU_SAMPAI}` : `Promo sudah berakhir pada ${GGS_PROMO_BERLAKU_SAMPAI}`}
              </p>
              <a href="#ggs-treatments" className="ggs-jump">Lihat daftar harga <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" /></a>
            </div>
          </div>
        </section>

        <section className="ggs-section" aria-labelledby="ggs-treatments">
          <h2 id="ggs-treatments" className="ggs-h2">Pilih treatment</h2>
          <div className="ggs-studio-switch" role="group" aria-label="Pilih untuk cewek atau cowok">
            {GGS_STUDIO.map((st) => (
              <button key={st.id} type="button" aria-pressed={st.id === studio} data-studio={st.id} onClick={() => setStudio(st.id)} className="ggs-studio-btn">
                <span className="ggs-studio-untuk">{st.untuk}</span>
                <span className="ggs-studio-nama">GGS {st.nama} · {st.sub}</span>
              </button>
            ))}
          </div>
          <div className="ggs-tabs" role="tablist" aria-label="Kategori treatment">
            {daftarKategori.map((k) => (
              <button key={k.id} type="button" role="tab" id={`ggs-tab-${k.id}`} aria-selected={k.id === kategori?.id} onClick={() => setTab(k.id)} className="ggs-tab">
                {k.label}
              </button>
            ))}
          </div>
          <div role="tabpanel" aria-labelledby={`ggs-tab-${kategori?.id ?? ""}`} className="ggs-groups">
            {kategori?.kelompok.map((kel) => (
              <div key={kel.judul} className="ggs-group">
                <h3 className="ggs-group-title">{kel.judul}</h3>
                <ul>
                  {kel.items.map((t) => {
                    const promo = hargaPromoGgsTeks(t);
                    return (
                      <li key={t.nama} className="ggs-row">
                        <div className="min-w-0">
                          <p className="ggs-row-name">{t.nama}</p>
                          {t.ket && <p className="ggs-row-note">{t.ket}</p>}
                        </div>
                        <div className="ggs-row-price">
                          {promo ? (
                            <>
                              <span className="ggs-price-old"><span className="sr-only">Harga normal </span>{hargaNormalGgs(t)}</span>
                              <span className="ggs-price-new"><span className="sr-only">Harga promo </span>{promo}</span>
                            </>
                          ) : (
                            <>
                              <span className="ggs-row-nopromo">Tidak termasuk promo</span>
                              <span className="ggs-price-normal">{hargaNormalGgs(t)}</span>
                            </>
                          )}
                        </div>
                        <button
                          type="button"
                          disabled={!aktif}
                          onClick={() => {
                            tambahPesananGgs(kunciTreatmentGgs(kategori?.id ?? "", kel.judul, t.nama));
                            navigate("/pesanan");
                          }}
                          className="ggs-order"
                          aria-label={`Pesan ${t.nama} (${kel.judul})`}
                        >
                          <MessageCircle className="h-4 w-4" aria-hidden="true" />
                          Pesan
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="ggs-section" aria-labelledby="ggs-cara">
          <h2 id="ggs-cara" className="ggs-h2">Cara pakai promo</h2>
          <ol className="ggs-steps">
            {LANGKAH.map((l, i) => (
              <li key={l.judul} className="ggs-step">
                <span className="ggs-step-no" aria-hidden="true">{i + 1}</span>
                <div>
                  <p className="ggs-step-title">{l.judul}</p>
                  <p className="ggs-step-text">{l.isi}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="ggs-footer" aria-label="Kontak GGS Beauty dan Barber">
          {GGS_STUDIO.map((st) => (
            <div key={st.id} className="ggs-foot-panel" data-studio={st.id}>
              <p className="ggs-foot-name">{st.nama}</p>
              <p className="ggs-foot-sub">{st.sub}</p>
              <a href={`https://instagram.com/${st.instagram}`} target="_blank" rel="noopener noreferrer" className="ggs-foot-ig">
                <Instagram className="h-3.5 w-3.5" aria-hidden="true" />@{st.instagram}
              </a>
              <p className="ggs-foot-wa">WA {st.wa}</p>
            </div>
          ))}
          <button
            type="button"
            disabled={!aktif}
            onClick={() => navigate("/pesanan")}
            className="ggs-book"
            aria-label="Book now, buka halaman Pesanan"
          >
            <span>Book</span><span>Now!</span>
          </button>
        </section>
      </main>
    </Layout>
  );
}
