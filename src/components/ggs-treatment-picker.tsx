import { useState } from "react";
import { Check, Plus } from "lucide-react";
import { hapusPesananGgs, tambahPesananGgs } from "@/hooks/use-ggs-cart";
import {
  GGS_STUDIO,
  hargaNormalGgs,
  hargaPromoGgsTeks,
  kategoriStudioGgs,
  kunciTreatmentGgs,
  type GgsStudioId,
} from "@/data/ggs-beauty-promo";

/**
 * Daftar treatment yang bisa ditambah atau dilepas di tempat, tanpa pindah
 * halaman, supaya isian formulir Pesanan tidak hilang.
 */
export function GgsTreatmentPicker({ dipilih, onTambah }: { dipilih: string[]; onTambah?: () => void }) {
  const [studio, setStudio] = useState<GgsStudioId>("beauty");
  const [tab, setTab] = useState("");
  const daftarKategori = kategoriStudioGgs(studio);
  const kategori = daftarKategori.find((k) => k.id === tab) ?? daftarKategori[0];

  return (
    <div className="pesanan-picker">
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
          <button key={k.id} type="button" role="tab" id={`pilih-tab-${k.id}`} aria-selected={k.id === kategori?.id} onClick={() => setTab(k.id)} className="ggs-tab">
            {k.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" aria-labelledby={`pilih-tab-${kategori?.id ?? ""}`} className="ggs-groups">
        {kategori?.kelompok.map((kel) => (
          <div key={kel.judul} className="ggs-group">
            <h3 className="ggs-group-title">{kel.judul}</h3>
            <ul>
              {kel.items.map((t) => {
                const promo = hargaPromoGgsTeks(t);
                const kunci = kunciTreatmentGgs(kategori.id, kel.judul, t.nama);
                const ada = dipilih.includes(kunci);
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
                      aria-pressed={ada}
                      onClick={() => {
                        if (ada) return hapusPesananGgs([kunci]);
                        tambahPesananGgs(kunci);
                        onTambah?.();
                      }}
                      className="ggs-order ggs-pick"
                      aria-label={`${ada ? "Batalkan" : "Tambah"} ${t.nama} (${kel.judul})`}
                    >
                      {ada ? <Check className="h-4 w-4" aria-hidden="true" /> : <Plus className="h-4 w-4" aria-hidden="true" />}
                      {ada ? "Dipilih" : "Tambah"}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
