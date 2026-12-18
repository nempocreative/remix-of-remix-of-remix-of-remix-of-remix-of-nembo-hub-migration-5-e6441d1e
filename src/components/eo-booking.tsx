import { useState, type FormEvent } from "react";
import { ArrowRight, CalendarDays, ChevronDown, MapPin, PartyPopper, Users } from "lucide-react";
import { ikonSel, isiSel, kotakSel, labelSel, sel } from "@/components/travel/sel-pesan";
import { pilihanTamu } from "@/data/pesan-wedding";
import { jenisAcaraEo, paketEo, waEoUrl } from "@/data/pesan-eo";

const ikon = `${ikonSel} hidden sm:block`;
const panah = "size-4 shrink-0 text-muted-foreground";

/** Kartu isian ringkas seperti kartu pemesanan perjalanan di beranda; paket yang dipilih ikut dipakai bagian paket di bawahnya. */
export function EoBooking({ paket, onPaket }: { paket: number; onPaket: (i: number) => void }) {
  const [acara, setAcara] = useState("");
  const [tanggal, setTanggal] = useState("");
  const [lokasi, setLokasi] = useState("");
  const [tamu, setTamu] = useState("");

  const kirim = (e: FormEvent) => {
    e.preventDefault();
    window.open(waEoUrl({ paket: paketEo[paket] ?? paketEo[1], acara, tanggal, lokasi, tamu }), "_blank", "noopener,noreferrer");
  };

  return (
    <form aria-label="Konsultasi acara" onSubmit={kirim} className="rounded-3xl border border-border bg-card p-3 shadow-lg shadow-brand-navy/10 sm:p-4">
      <div role="group" aria-label="Paket EO" className="flex gap-1 rounded-full bg-brand-sky p-1 lg:inline-flex">
        {paketEo.map((p, i) => (
          <button key={p} type="button" aria-pressed={paket === i} onClick={() => onPaket(i)} className={`h-9 min-w-0 flex-1 truncate rounded-full px-2 text-xs font-bold transition-colors min-[400px]:px-4 sm:text-sm lg:flex-none ${paket === i ? "bg-brand text-primary-foreground shadow-sm" : "text-brand-navy/70 hover:text-brand"}`}>
            {p}
          </button>
        ))}
      </div>

      <div className={`mt-2.5 ${kotakSel}`}>
        <div className={`${sel} col-span-2`}>
          <PartyPopper className={ikon} />
          <div className="min-w-0 flex-1"><label htmlFor="eo-acara" className={labelSel}>Jenis acara</label>
            <select id="eo-acara" className={`${isiSel} cursor-pointer truncate`} value={acara} onChange={(e) => setAcara(e.target.value)}>
              <option value="">Belum tahu</option>
              {jenisAcaraEo.map((a) => <option key={a} value={a}>{a}</option>)}
            </select>
          </div>
          <ChevronDown aria-hidden className={panah} />
        </div>
        <div className={sel}>
          <CalendarDays className={ikon} />
          <div className="min-w-0 flex-1"><label htmlFor="eo-tanggal" className={labelSel}>Tanggal acara</label><input id="eo-tanggal" type="date" className={isiSel} value={tanggal} onChange={(e) => setTanggal(e.target.value)} /></div>
        </div>
        <div className={sel}>
          <Users className={ikon} />
          <div className="min-w-0 flex-1"><label htmlFor="eo-tamu" className={labelSel}>Jumlah tamu</label>
            <select id="eo-tamu" className={`${isiSel} cursor-pointer truncate`} value={tamu} onChange={(e) => setTamu(e.target.value)}>
              <option value="">Belum tahu</option>
              {pilihanTamu.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <ChevronDown aria-hidden className={panah} />
        </div>
        <div className={`${sel} col-span-2`}>
          <MapPin className={ikon} />
          <div className="min-w-0 flex-1"><label htmlFor="eo-lokasi" className={labelSel}>Lokasi acara</label><input id="eo-lokasi" type="text" maxLength={80} autoComplete="off" placeholder="Gedung atau kota" className={`${isiSel} placeholder:font-normal placeholder:text-muted-foreground`} value={lokasi} onChange={(e) => setLokasi(e.target.value)} /></div>
        </div>
      </div>

      <div className="mt-2.5 flex lg:justify-end">
        <button type="submit" className="flex h-11 w-full shrink-0 items-center justify-center gap-2 rounded-full bg-brand px-6 text-sm font-bold text-primary-foreground shadow-sm transition hover:-translate-y-0.5 lg:w-auto">
          Konsultasi lewat WhatsApp<ArrowRight className="size-4" />
        </button>
      </div>
    </form>
  );
}
