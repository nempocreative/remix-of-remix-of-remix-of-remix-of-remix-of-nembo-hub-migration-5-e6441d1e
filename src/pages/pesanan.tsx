import { useState, type FormEvent } from "react";
import { ChevronUp, MessageCircle, Plus, Trash2, X } from "lucide-react";
import { GgsTreatmentPicker } from "@/components/ggs-treatment-picker";
import { Layout } from "@/components/layout";
import { SEO } from "@/components/seo";
import { catatRiwayatGgs, hapusPesananGgs, hapusRiwayatGgs, usePesananGgs, useRiwayatGgs } from "@/hooks/use-ggs-cart";
import {
  GGS_PROMO_BERLAKU_SAMPAI,
  GGS_CATATAN_TOTAL,
  GGS_PROMO_KODE,
  GGS_JENIS_KELAMIN,
  GGS_STATUS_PEMESAN,
  GGS_TOTAL_OLEH_ADMIN,
  totalGgs,
  GGS_STUDIO,
  hargaNormalGgs,
  hargaPromoGgsTeks,
  itemPesananGgs,
  jamGgs,
  tanggalGgs,
  promoGgsAktif,
  waKeranjangGgsUrl,
  type GgsItemPesanan,
  type GgsPesanan,
  type GgsStudioId,
} from "@/data/ggs-beauty-promo";

export default function PesananPage() {
  const aktif = promoGgsAktif(new Date());
  const kunciDipilih = usePesananGgs();
  const riwayat = useRiwayatGgs();
  const [pilih, setPilih] = useState(false);
  const items = kunciDipilih.map(itemPesananGgs).filter((x): x is GgsItemPesanan => x !== null);
  const [nama, setNama] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [jenisKelamin, setJenisKelamin] = useState<GgsPesanan["jenisKelamin"] | "">("");
  const [status, setStatus] = useState<GgsPesanan["status"] | "">("");
  const [tanggal, setTanggal] = useState("");
  const [jam, setJam] = useState("");
  const [catatan, setCatatan] = useState("");
  const [terkirim, setTerkirim] = useState<string | null>(null);
  const ada = items.length > 0;
  const total = totalGgs(items);
  const perStudio = GGS_STUDIO.map((studio) => ({ studio, items: items.filter((i) => i.studio === studio.id) })).filter((g) => g.items.length > 0);

  // Tidak ada yang disimpan: formulir langsung membuka WhatsApp studio dari klik ini.
  const kirim = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const tombol = (e.nativeEvent as SubmitEvent).submitter;
    const studioId = (tombol instanceof HTMLButtonElement ? tombol.value : perStudio[0]?.studio.id) as GgsStudioId | undefined;
    const grup = perStudio.find((g) => g.studio.id === studioId);
    if (!grup || !jenisKelamin || !status) return;
    window.open(waKeranjangGgsUrl(grup.studio.id, grup.items, { nama, whatsapp, jenisKelamin, status, tanggal, jam, catatan }), "_blank", "noopener,noreferrer");
    catatRiwayatGgs({
      id: String(Date.now()),
      waktu: new Date().toISOString(),
      studio: grup.studio.nama,
      nama: nama.trim(),
      tanggal,
      jam,
      total: totalGgs(grup.items)?.bayar ?? "ditotalkan oleh admin",
      items: grup.items.map((i) => ({ nama: i.t.nama, kelompok: i.kelompok, harga: hargaPromoGgsTeks(i.t) ?? hargaNormalGgs(i.t) })),
    });
    hapusPesananGgs(grup.items.map((i) => i.kunci));
    setTerkirim(grup.studio.nama);
  };

  return (
    <Layout>
      <SEO
        title="Pesanan — Nempo.id"
        description="Lihat treatment yang kamu pilih, isi formulir reservasi, lalu kirim pesanan ke WhatsApp dengan kode promo Nempo."
        path="/pesanan"
      />
      <main className="ggs-page">
        <div className="pesanan-wrap">
          <header>
            <h1 className="pesanan-title">Pesanan</h1>
            <p className="pesanan-sub">Treatment yang kamu pilih terkumpul di sini. Isi formulir, lalu kirim ke WhatsApp studio.</p>
          </header>

          {terkirim && (
            <>
              <p className="pesanan-card pesanan-sent" role="status">
                Pesanan GGS {terkirim} sudah dibuka di WhatsApp. Tekan kirim di WhatsApp supaya sampai ke studio. Setelah admin kasir mengonfirmasi jadwal dan total akhirnya, transfer ke rekening yang tertulis di pesan WhatsApp itu.
              </p>
            </>
          )}

          <form onSubmit={kirim} className="ggs-form">
            {ada ? (
              <>
              {perStudio.map(({ studio, items: daftar }) => (
                <section key={studio.id} className="ggs-group" aria-label={`Pesanan GGS ${studio.nama}`}>
                  <h2 className="ggs-group-title">GGS {studio.nama} · {studio.untuk}</h2>
                  <ul>
                    {daftar.map((it) => (
                      <li key={it.kunci} className="ggs-row pesanan-row">
                        <div className="min-w-0">
                          <p className="ggs-row-name">{it.t.nama}</p>
                          <p className="ggs-row-note">{it.kelompok}</p>
                        </div>
                        <div className="ggs-row-price">
                          {hargaPromoGgsTeks(it.t) ? (
                            <>
                              <span className="ggs-price-old"><span className="sr-only">Harga normal </span>{hargaNormalGgs(it.t)}</span>
                              <span className="ggs-price-new"><span className="sr-only">Harga promo </span>{hargaPromoGgsTeks(it.t)}</span>
                            </>
                          ) : (
                            <span className="ggs-price-normal">{hargaNormalGgs(it.t)}</span>
                          )}
                        </div>
                        <button type="button" onClick={() => hapusPesananGgs([it.kunci])} className="ggs-remove" aria-label={`Hapus ${it.t.nama} (${it.kelompok})`}>
                          <X className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
              <div className="pesanan-actions">
              {aktif && (
                <button type="button" onClick={() => setPilih((v) => !v)} aria-expanded={pilih} className="pesanan-add">
                  {pilih ? <ChevronUp className="h-4 w-4" aria-hidden="true" /> : <Plus className="h-4 w-4" aria-hidden="true" />}
                  {pilih ? "Tutup daftar treatment" : "Tambah treatment"}
                </button>
              )}
                <button type="button" onClick={() => hapusPesananGgs(items.map((i) => i.kunci))} className="pesanan-clear">
                  <Trash2 className="h-4 w-4" aria-hidden="true" />Hapus semua
                </button>
              </div>
              </>
            ) : (
              <div className="pesanan-card pesanan-empty">
                <p className="pesanan-empty-title">Belum ada pesanan</p>
                <p className="pesanan-sub">
                  {aktif ? "Pilih treatment GGS Beauty dan Barber di bawah ini, langsung masuk ke pesanan." : `Promo GGS sudah berakhir pada ${GGS_PROMO_BERLAKU_SAMPAI}.`}
                </p>
              </div>
            )}
            {aktif && (pilih || !ada) && <GgsTreatmentPicker dipilih={kunciDipilih} onTambah={() => setPilih(true)} />}
            {ada && (
              <>
              <div className="pesanan-card ggs-form">
                <label className="ggs-field">
                  <span className="ggs-form-label">Nama</span>
                  <input required value={nama} onChange={(e) => setNama(e.target.value)} maxLength={60} autoComplete="name" className="ggs-input" placeholder="Nama kamu" />
                </label>
                <label className="ggs-field">
                  <span className="ggs-form-label">Nomor WhatsApp</span>
                  <input required type="tel" inputMode="tel" value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} pattern="[0-9+ \-]{9,18}" title="Isi nomor WhatsApp yang aktif, contoh 0812 3456 7890" maxLength={18} autoComplete="tel" className="ggs-input" placeholder="0812 3456 7890" />
                </label>
                <fieldset className="ggs-field pesanan-choice">
                  <legend className="ggs-form-label">Jenis kelamin</legend>
                  <div className="pesanan-choice-row">
                    {GGS_JENIS_KELAMIN.map((j) => (
                      <label key={j} className="pesanan-choice-opt">
                        <input required type="radio" name="jenis-kelamin" value={j} checked={jenisKelamin === j} onChange={() => setJenisKelamin(j)} />
                        <span>{j}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
                <fieldset className="ggs-field pesanan-choice">
                  <legend className="ggs-form-label">Status</legend>
                  <div className="pesanan-choice-row">
                    {GGS_STATUS_PEMESAN.map((x) => (
                      <label key={x} className="pesanan-choice-opt">
                        <input required type="radio" name="status-pemesan" value={x} checked={status === x} onChange={() => setStatus(x)} />
                        <span>{x}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
                <div className="ggs-field-row">
                  <label className="ggs-field">
                    <span className="ggs-form-label">Tanggal</span>
                    <input required type="date" value={tanggal} onChange={(e) => setTanggal(e.target.value)} className="ggs-input" />
                  </label>
                  <label className="ggs-field">
                    <span className="ggs-form-label">Jam</span>
                    <input required type="time" value={jam} onChange={(e) => setJam(e.target.value)} className="ggs-input" />
                  </label>
                </div>
                <label className="ggs-field">
                  <span className="ggs-form-label">Keterangan lain (opsional)</span>
                  <textarea value={catatan} onChange={(e) => setCatatan(e.target.value)} maxLength={300} rows={2} className="ggs-input" placeholder="Permintaan khusus atau info tambahan" />
                </label>
                <label className="ggs-field">
                  <span className="ggs-form-label">Kode promo</span>
                  <input readOnly value={GGS_PROMO_KODE} className="ggs-input ggs-input-kode" />
                </label>
              </div>

              <section className="pesanan-card pesanan-summary" aria-labelledby="pesanan-ringkasan">
                <h2 id="pesanan-ringkasan" className="pesanan-h2">Ringkasan pembayaran</h2>
                <dl>
                  {perStudio.map(({ studio, items: daftar }) => (
                    <div key={studio.id} className="pesanan-sum-row">
                      <dt>GGS {studio.nama} · {daftar.length} treatment</dt>
                      <dd>{totalGgs(daftar)?.bayar ?? "Ditotalkan admin"}</dd>
                    </div>
                  ))}
                  {total && (
                    <>
                  <div className="pesanan-sum-row pesanan-sum-muted">
                    <dt>Harga normal</dt>
                    <dd><s>{total.normal}</s></dd>
                  </div>
                  {total.hemat !== null && (
                    <div className="pesanan-sum-row pesanan-sum-hemat">
                      <dt>Hemat kode {GGS_PROMO_KODE}</dt>
                      <dd>− {total.hemat}</dd>
                    </div>
                  )}
                  <div className="pesanan-sum-row pesanan-sum-total">
                    <dt>Perkiraan total</dt>
                    <dd>{total.bayar}</dd>
                  </div>
                    </>
                  )}
                </dl>
                <p className="pesanan-note">{total ? GGS_CATATAN_TOTAL : `Ada treatment dengan harga rentang, jadi totalnya belum bisa dihitung di sini. ${GGS_TOTAL_OLEH_ADMIN}`}</p>
              </section>

              <div className="pesanan-send">
                {perStudio.map(({ studio }) => (
                  <button key={studio.id} type="submit" name="studio" value={studio.id} disabled={!aktif} className="ggs-form-submit">
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Kirim ke WhatsApp GGS {studio.nama}
                  </button>
                ))}
                {perStudio.length > 1 && <p className="pesanan-sent">Treatment cewek dan cowok dikirim ke nomor studio masing-masing, jadi ada dua tombol kirim.</p>}
              </div>
              </>
            )}
          </form>

          {riwayat.length > 0 && (
            <section className="pesanan-history" aria-labelledby="pesanan-riwayat">
              <div className="pesanan-actions">
                <h2 id="pesanan-riwayat" className="pesanan-h2">Riwayat pesanan</h2>
                <button type="button" onClick={() => hapusRiwayatGgs()} className="pesanan-clear">
                  <Trash2 className="h-4 w-4" aria-hidden="true" />Hapus riwayat
                </button>
              </div>
              <p className="pesanan-sub">Tersimpan di browser ini saja, sampai kamu menghapusnya atau membersihkan data browser.</p>
              <ul className="pesanan-history-list">
                {riwayat.map((r) => (
                  <li key={r.id} className="pesanan-card pesanan-history-item">
                    <div className="min-w-0">
                      <p className="ggs-row-name">GGS {r.studio} · {tanggalGgs(r.tanggal)}, {jamGgs(r.jam)}</p>
                      <p className="ggs-row-note">Atas nama {r.nama}</p>
                      <ul className="pesanan-history-items">
                        {r.items.map((it) => (
                          <li key={`${it.kelompok}|${it.nama}`}>{it.nama} <span>· {it.harga}</span></li>
                        ))}
                      </ul>
                      {r.total && <p className="pesanan-history-total">Total <span>{r.total}</span></p>}
                    </div>
                    <button type="button" onClick={() => hapusRiwayatGgs(r.id)} className="ggs-remove" aria-label={`Hapus riwayat GGS ${r.studio} ${tanggalGgs(r.tanggal)}`}>
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </main>
    </Layout>
  );
}
