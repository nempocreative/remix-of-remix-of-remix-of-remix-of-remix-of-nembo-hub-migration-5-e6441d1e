import { useState } from "react";
import { ArrowRight, CalendarDays, ChevronRight } from "lucide-react";
import { Link } from "@/lib/wouter";
import { familyGathering as fg, fgItinerary, fgKota, fgTeks, type FgKota } from "@/data/family-gathering-garut";

const CONTOH_HARI = 2;

/** Cuplikan jadwal Family Gathering di beranda: contoh acara 2 hari per kota, tombolnya membuka halaman paket. */
export function FgHomeSchedule() {
  const [kotaId, setKotaId] = useState<FgKota["id"]>("garut");
  const kota = fgKota(kotaId);
  const jadwal = fgItinerary(CONTOH_HARI);
  return (
    <div>
      <div className="mb-3 flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
          <CalendarDays className="h-5 w-5" strokeWidth={1.75} />
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="text-base font-black leading-tight text-foreground">Jadwal Family Gathering</h2>
          <p className="mt-0.5 truncate text-[10px] font-bold uppercase tracking-[0.08em] text-muted-foreground">Contoh acara 2 Hari 1 Malam</p>
        </div>
        <Link href="/family-gathering" className="flex shrink-0 items-center gap-0.5 text-xs font-bold text-primary hover:underline">
          Lihat paket <ChevronRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="rounded-3xl border border-border bg-card p-4 shadow-sm sm:p-5">
        <div role="group" aria-label="Kota tujuan" className="flex flex-wrap gap-2">
          {fg.kota.map((k) => (
            <button
              type="button"
              key={k.id}
              aria-pressed={k.id === kotaId}
              onClick={() => setKotaId(k.id)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors ${k.id === kotaId ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background text-foreground hover:border-primary/50"}`}
            >
              {k.nama}
            </button>
          ))}
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 sm:gap-6">
          {jadwal.map((h) => (
            <div key={h.hari} className="min-w-0">
              <p className="text-xs font-bold tracking-wide text-primary">{h.hari.toUpperCase()}</p>
              <ol className="ml-1.5 mt-2 space-y-2.5 border-l-2 border-dashed border-primary/40 pl-4 text-sm text-muted-foreground">
                {h.acara.map((a) => (
                  <li key={a} className="relative">
                    <span aria-hidden className="absolute -left-[22px] top-1.5 size-2.5 rounded-full bg-primary ring-4 ring-card" />
                    {fgTeks(a, kota)}
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-t border-dashed border-border pt-4">
          <p className="min-w-0 text-xs leading-5 text-muted-foreground">Jadwal aslinya mengikuti tanggal, jumlah peserta, dan tujuan pilihan rombonganmu.</p>
          <Link href="/family-gathering" className="inline-flex shrink-0 items-center gap-1 rounded-full bg-primary px-4 py-2.5 text-xs font-bold text-primary-foreground transition-colors hover:bg-primary/90">
            Susun jadwalku <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
