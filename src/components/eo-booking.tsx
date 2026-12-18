import { useState, type FormEvent } from "react";
import { ArrowRight, CalendarDays, ChevronDown, Handshake, MapPin, PartyPopper, Users } from "lucide-react";
import { ikonSel, isiSel, kotakSel, labelSel, sel } from "@/components/travel/sel-pesan";
import { pilihanTamu } from "@/data/pesan-wedding";
import { bentukKerjaSamaEo, jenisAcaraEo, waEoUrl } from "@/data/pesan-eo";

const ikon = `${ikonSel} hidden sm:block`;
const panah = "size-4 shrink-0 text-muted-foreground";

/** Kartu isian ringkas seperti kartu pemesanan perjalanan di beranda: menanyakan mau acara apa dan bentuk kerja samanya. */
export function EoBooking() {
  const [kerjaSama, setKerjaSama] = useState("");
  const [acara, setAcara] = useState("");
  const [tanggal, setTanggal] = useState("");
  const [lokasi, setLokasi] = useState("");
  const [tamu, setTamu] = useState("");

  const kirim = (e: FormEvent) => {
    e.preventDefault();
    window.open(waEoUrl({ kerjaSama, acara, tanggal, lokasi, tamu }), "_blank", "noopener,noreferrer");
  };

  return (
    <form aria-label="Konsultasi acara" onSubmit={kirim} className="rounded-3xl border border-border bg-card p-3 shadow-lg shadow-brand-navy/10 sm:p-4">
      <div className={kotakSel}>
        <div className={`${sel} col-span-2 lg:flex-[1.7]`}>
          <PartyPopper className={ikon} />
          <div className="min-w-0 flex-1"><label htmlFor="eo-acara" className={labelSel}>Mau acara apa?</label>
            <select id="eo-acara" className={`${isiSel} cursor-pointer truncate`} value={acara} onChange={(e) => setAcara(e.target.value)}>
              <option value="">Belum tahu</option>
              {jenisAcaraEo.map((a) => <option key={a} value={a}>{a}</option>)}
            </select>
          </div>
          <ChevronDown aria-hidden className={panah} />
        </div>
        <div className={`${sel} col-span-2 lg:flex-[1.7]`}>
          <Handshake className={ikon} />
          <div className="min-w-0 flex-1"><label htmlFor="eo-kerja-sama" className={labelSel}>Kerja samanya seperti apa?</label>
            <select id="eo-kerja-sama" className={`${isiSel} cursor-pointer truncate`} value={kerjaSama} onChange={(e) => setKerjaSama(e.target.value)}>
              <option value="">Belum tahu, minta saran</option>
              {bentukKerjaSamaEo.map((k) => <option key={k} value={k}>{k}</option>)}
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
