import { useState, type FormEvent } from "react";
import { ArrowRight, CalendarHeart, ChevronDown, MapPin, Music, Users } from "lucide-react";
import { weddingPackages, weddingAdatOptions, weddingRupiah } from "@/data/wedding-packages";
import { perkiraanWedding, pilihanTamu, waWeddingUrl } from "@/data/pesan-wedding";

const sel = "flex min-w-0 items-center gap-2.5 bg-card px-3 py-2 text-left transition-colors focus-within:bg-wed-blush lg:flex-1 lg:px-4 lg:py-2.5";
const ikon = "hidden size-[18px] shrink-0 text-wed-rose sm:block";
const label = "block truncate text-[11px] font-semibold leading-4 text-wed-ink/60";
const isi = "block h-6 w-full min-w-0 max-w-full appearance-none bg-transparent text-left text-sm font-bold text-wed-ink outline-hidden placeholder:font-normal placeholder:text-wed-ink/45";
const panah = "size-4 shrink-0 text-wed-ink/45";

/** Kartu isian ringkas seperti kartu pemesanan perjalanan di beranda; paket yang dipilih ikut dipakai bagian paket di bawahnya. */
export function WeddingBooking({ paket, onPaket }: { paket: number; onPaket: (i: number) => void }) {
  const [adat, setAdat] = useState("");
  const [tanggal, setTanggal] = useState("");
  const [lokasi, setLokasi] = useState("");
  const [tamu, setTamu] = useState("");
  const nama = (weddingPackages[paket] ?? weddingPackages[1]).name;

  const kirim = (e: FormEvent) => {
    e.preventDefault();
    window.open(waWeddingUrl({ paket: nama, adat, tanggal, lokasi, tamu }), "_blank", "noopener,noreferrer");
  };

  return (
    <form aria-label="Konsultasi wedding" onSubmit={kirim} className="rounded-3xl border border-wed-rose/20 bg-card p-3 shadow-lg shadow-wed-rose/10 sm:p-4">
      <div role="group" aria-label="Paket WO" className="flex gap-1 rounded-full bg-wed-blush p-1 lg:inline-flex">
        {weddingPackages.map((p, i) => (
          <button key={p.name} type="button" aria-pressed={paket === i} onClick={() => onPaket(i)} className={`h-9 min-w-0 flex-1 truncate rounded-full px-2 text-xs font-bold transition-colors min-[400px]:px-4 sm:text-sm lg:flex-none ${paket === i ? "bg-wed-rose text-primary-foreground shadow-sm" : "text-wed-ink/70 hover:text-wed-rose"}`}>
            {p.name}
          </button>
        ))}
      </div>

      <div className="mt-2.5 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-wed-ink/10 bg-wed-ink/10 lg:flex">
        <div className={sel}>
          <CalendarHeart className={ikon} />
          <div className="min-w-0 flex-1"><label htmlFor="wed-tanggal" className={label}>Tanggal acara</label><input id="wed-tanggal" type="date" className={isi} value={tanggal} onChange={(e) => setTanggal(e.target.value)} /></div>
        </div>
        <div className={sel}>
          <Users className={ikon} />
          <div className="min-w-0 flex-1"><label htmlFor="wed-tamu" className={label}>Jumlah tamu</label>
            <select id="wed-tamu" className={`${isi} cursor-pointer truncate`} value={tamu} onChange={(e) => setTamu(e.target.value)}>
              <option value="">Belum tahu</option>
              {pilihanTamu.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <ChevronDown aria-hidden className={panah} />
        </div>
        <div className={`${sel} col-span-2`}>
          <MapPin className={ikon} />
          <div className="min-w-0 flex-1"><label htmlFor="wed-lokasi" className={label}>Lokasi acara</label><input id="wed-lokasi" type="text" maxLength={80} autoComplete="off" placeholder="Gedung atau kota" className={isi} value={lokasi} onChange={(e) => setLokasi(e.target.value)} /></div>
        </div>
        <div className={`${sel} col-span-2`}>
          <Music className={ikon} />
          <div className="min-w-0 flex-1"><label htmlFor="wed-adat" className={label}>Upacara adat Sunda</label>
            <select id="wed-adat" className={`${isi} cursor-pointer truncate`} value={adat} onChange={(e) => setAdat(e.target.value)}>
              <option value="">Tidak pakai</option>
              {weddingAdatOptions.map((a) => <option key={a.name} value={a.name}>{a.name}</option>)}
            </select>
          </div>
          <ChevronDown aria-hidden className={panah} />
        </div>
      </div>

      <div className="mt-2.5 flex flex-col gap-2 lg:flex-row-reverse lg:items-center lg:justify-between lg:gap-4">
        <button type="submit" className="flex h-11 w-full shrink-0 items-center justify-center gap-2 rounded-full bg-wed-rose px-6 text-sm font-bold text-primary-foreground shadow-sm transition hover:-translate-y-0.5 lg:w-auto">
          Konsultasi lewat WhatsApp<ArrowRight className="size-4" />
        </button>
        <p role="status" className="text-center text-xs leading-5 text-wed-ink/70 lg:text-left">
          Perkiraan biaya <span className="inline-block rounded-full bg-wed-blush px-2 py-0.5 font-bold text-wed-rose">{weddingRupiah(perkiraanWedding({ paket: nama, adat }))}</span>
        </p>
      </div>
    </form>
  );
}
