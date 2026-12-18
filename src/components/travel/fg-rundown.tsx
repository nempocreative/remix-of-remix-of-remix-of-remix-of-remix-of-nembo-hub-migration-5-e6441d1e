import { useState, type ReactNode } from "react";
import { useServerFn } from "@tanstack/react-start";
import { ListChecks, Loader2, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { rundownFamilyGathering } from "@/lib/fg-rundown.functions";
import { kunciRundown, rundownTetap, validasiMintaRundown, type MintaRundown, type RundownFg } from "@/data/family-gathering-rundown";

/**
 * Rekomendasi rundown dari pilihan pengunjung (jenis rombongan, tanggal, kota dan tujuan, peserta, kegiatan).
 * Sebelum diminta, `children` (gambaran acara umum) yang tampil. Tidak ada yang disimpan.
 * Bila penyusunan lewat model tidak tersedia atau gagal, rundown aturan tetap yang tampil, jadi pengunjung selalu mendapat rundown.
 */
export function FgRundown({ minta, onButuhPeserta, children }: { minta: MintaRundown; onButuhPeserta: () => void; children: ReactNode }) {
  const susun = useServerFn(rundownFamilyGathering);
  const [memuat, setMemuat] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasil, setHasil] = useState<{ kunci: string; rundown: RundownFg; sumber: "model" | "tetap" } | null>(null);
  const kunci = kunciRundown(minta);
  const usang = hasil !== null && hasil.kunci !== kunci;

  async function kirim() {
    const err = validasiMintaRundown(minta);
    setError(err);
    if (err) { if (err.includes("peserta")) onButuhPeserta(); return; }
    setMemuat(true);
    try {
      const r = await susun({ data: minta });
      setHasil({ kunci, ...r });
    } catch { setHasil({ kunci, rundown: rundownTetap(minta), sumber: "tetap" }); } // server tak terjangkau: susun di sini dengan aturan tetap
    finally { setMemuat(false); }
  }

  return (
    <div aria-busy={memuat}>
      {hasil ? (
        <section aria-label="Rekomendasi rundown" data-sumber={hasil.sumber}>
          <h3 className="font-semibold">Rekomendasi rundown untuk rombonganmu</h3>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">{hasil.rundown.ringkasan}</p>
          {hasil.rundown.hari.map((h) => (
            <div key={h.judul} className="mt-4">
              <p className="text-xs font-bold tracking-wide text-primary">{h.judul.toUpperCase()}</p>
              <ol className="ml-1.5 mt-2 space-y-3 border-l-2 border-dashed border-primary/40 pl-4 text-sm">
                {h.acara.map((a, i) => (
                  <li key={`${a.jam}-${i}`} className="relative">
                    <span aria-hidden className="absolute -left-[22px] top-1.5 size-2.5 rounded-full bg-primary ring-4 ring-secondary" />
                    <span className="font-bold text-brand-navy">{a.jam}</span> <span className="font-semibold">{a.kegiatan}</span>
                    {a.keterangan && <span className="block text-xs leading-5 text-muted-foreground">{a.keterangan}</span>}
                  </li>
                ))}
              </ol>
            </div>
          ))}
          {hasil.rundown.tips.length > 0 && (
            <div className="mt-4 rounded-xl bg-background p-3">
              <p className="text-xs font-bold tracking-wide text-brand-navy">TIPS UNTUK ROMBONGANMU</p>
              <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs leading-5 text-muted-foreground">{hasil.rundown.tips.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          )}
        </section>
      ) : children}

      <div className="mt-4 border-t border-border pt-4">
        {!hasil && <p className="mb-3 text-sm leading-6">Mau rundown yang pas dengan pilihanmu? Jenis rombongan, tanggal, tujuan, jumlah peserta, dan kegiatan yang kamu pilih disusun jadi jadwal per jam.</p>}
        {usang && !memuat && <p className="mb-3 text-xs font-semibold text-primary">Pilihanmu berubah. Susun ulang supaya rundown mengikuti pilihan terbaru.</p>}
        <Button type="button" variant={hasil ? "outline" : "default"} className="w-full" disabled={memuat} onClick={kirim}>
          {memuat ? <><Loader2 className="animate-spin" />Menyusun rundown…</> : hasil ? <><RefreshCw />Susun ulang rundown</> : <><ListChecks />Susun rekomendasi rundown</>}
        </Button>
        {memuat && <p role="status" className="mt-2 text-xs leading-5 text-muted-foreground">Sedang mengatur urutan tujuan dan jam acaranya, biasanya kurang dari satu menit…</p>}
        {error && <p role="alert" className="mt-2 text-sm font-semibold text-destructive">{error}</p>}
        <p className="mt-2 text-xs leading-5 text-muted-foreground">Rundown ini usulan otomatis dan bisa keliru. Jadwal, rute, dan ketersediaan akhirnya dipastikan tim Nempo setelah pilihanmu dikirim ke WhatsApp.</p>
      </div>
    </div>
  );
}
