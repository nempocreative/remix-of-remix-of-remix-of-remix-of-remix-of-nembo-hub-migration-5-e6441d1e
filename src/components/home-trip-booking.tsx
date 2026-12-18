import { useState, type FormEvent } from "react";
import { Building2, CalendarCheck, CalendarDays, MapPin, Minus, Mountain, Plus, Send, Trees, Users, UsersRound, Bus, Compass, type LucideIcon } from "lucide-react";
import { familyGathering as fg, fgBerangkatSetelahPulang, fgLama, fgPulangSetelahBerangkat, type FgKota } from "@/data/family-gathering-garut";
import { jenisPerjalanan, jenisPerjalananById, jumlahPeserta, waPerjalananUrl, type JenisPerjalanan } from "@/data/pesan-perjalanan";

const ikonJenis: Record<JenisPerjalanan["id"], LucideIcon> = { "family-gathering": UsersRound, "city-tour": Bus, trip: Compass };
const ikonKota: Record<FgKota["id"], LucideIcon> = { garut: Mountain, bandung: Building2, bogor: Trees };
const sel = "flex min-w-0 items-center gap-3 rounded-2xl border border-border bg-background px-3.5 py-2.5 transition-colors focus-within:border-brand";
const labelSel = "block text-[11px] font-semibold leading-4 text-muted-foreground";
const isiSel = "block h-7 w-full min-w-0 max-w-full appearance-none bg-transparent text-left text-[15px] font-bold text-foreground outline-hidden";

/** Kartu pemesanan perjalanan di beranda: pilih jenis, kota, tanggal, dan jumlah peserta, lalu tombolnya langsung membuka WhatsApp Nempo. Tidak ada yang disimpan. */
export function HomeTripBooking() {
  const [jenisId, setJenisId] = useState<JenisPerjalanan["id"]>("family-gathering");
  const [kotaId, setKotaId] = useState<FgKota["id"]>("garut");
  const [berangkat, setBerangkat] = useState("");
  const [pulang, setPulang] = useState("");
  const [peserta, setPeserta] = useState(2);
  const jenis = jenisPerjalananById(jenisId);
  const lama = fgLama(berangkat, pulang);
  const kurang = peserta < jenis.minimal;
  const aturPeserta = (n: number) => setPeserta(jumlahPeserta(n));
  // Berangkat dan pulang saling menyesuaikan; tanggal yang sudah diisi tidak pernah terhapus oleh kolom lain.
  const gantiBerangkat = (v: string) => { setBerangkat(v); setPulang((p) => fgPulangSetelahBerangkat(v, p)); };
  const gantiPulang = (v: string) => { setPulang(v); setBerangkat((b) => fgBerangkatSetelahPulang(v, b)); };

  const kirim = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (kurang) return;
    window.open(waPerjalananUrl({ jenis: jenisId, kota: kotaId, berangkat, pulang, peserta }), "_blank", "noopener,noreferrer");
  };

  return (
    <div>
      <form onSubmit={kirim} aria-label="Pesan perjalanan" className="overflow-hidden rounded-3xl border border-border bg-card shadow-lg">
        <div role="group" aria-label="Jenis perjalanan" className="grid grid-cols-3 bg-brand-navy p-1.5">
          {jenisPerjalanan.map((j) => { const Ikon = ikonJenis[j.id]; const on = j.id === jenisId; return (
            <button type="button" key={j.id} aria-pressed={on} onClick={() => setJenisId(j.id)} className={`flex min-w-0 flex-col items-center gap-1 rounded-2xl px-1.5 py-2.5 text-center text-[11px] font-bold leading-tight transition-colors sm:flex-row sm:justify-center sm:gap-2 sm:text-sm ${on ? "bg-card text-brand-navy shadow-sm" : "text-white/85 hover:bg-white/10"}`}>
              <Ikon className="size-5 shrink-0" strokeWidth={1.9} /><span className="min-w-0">{j.label}</span>
            </button>
          ); })}
        </div>

        <div className="p-4 sm:p-5">
          <p className="text-xs leading-5 text-muted-foreground" aria-live="polite">{jenis.ket}</p>

          <div className="mt-3">
            <span className={`${labelSel} mb-1.5 flex items-center gap-1`}><MapPin className="size-3.5 text-brand" />Kota tujuan</span>
            <div role="group" aria-label="Kota tujuan" className="grid grid-cols-3 gap-2">
              {fg.kota.map((k) => { const Ikon = ikonKota[k.id]; const on = k.id === kotaId; return (
                <button type="button" key={k.id} aria-pressed={on} onClick={() => setKotaId(k.id)} className={`flex min-w-0 items-center justify-center gap-1.5 rounded-2xl border px-2 py-2.5 text-sm font-bold transition-colors ${on ? "border-brand bg-brand-sky text-brand-navy" : "border-border bg-background text-foreground hover:border-brand/50"}`}>
                  <Ikon className="size-4 shrink-0" /><span className="min-w-0 truncate">{k.nama}</span>
                </button>
              ); })}
            </div>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2 lg:grid-cols-[1fr_1fr_1.1fr_auto] lg:gap-3">
            <div className={sel}>
              <CalendarDays className="hidden size-5 shrink-0 text-brand sm:block" />
              <div className="min-w-0 flex-1"><label htmlFor="home-berangkat" className={labelSel}>Berangkat</label><input id="home-berangkat" type="date" className={isiSel} value={berangkat} onChange={(e) => gantiBerangkat(e.target.value)} /></div>
            </div>
            <div className={sel}>
              <CalendarCheck className="hidden size-5 shrink-0 text-brand sm:block" />
              <div className="min-w-0 flex-1"><label htmlFor="home-pulang" className={labelSel}>Pulang</label><input id="home-pulang" type="date" min={berangkat || undefined} className={isiSel} value={pulang} onChange={(e) => gantiPulang(e.target.value)} /></div>
            </div>
            <div className={`${sel} col-span-2 lg:col-span-1`}>
              <Users className="size-5 shrink-0 text-brand" />
              <div className="min-w-0 flex-1"><label htmlFor="home-peserta" className={labelSel}>Jumlah peserta</label><input id="home-peserta" type="number" inputMode="numeric" min={jenis.minimal} max={1000} required className={`${isiSel} [appearance:textfield]`} value={peserta === 0 ? "" : peserta} placeholder="0" onChange={(e) => aturPeserta(Number(e.target.value))} /></div>
              <button type="button" aria-label="Kurangi peserta" disabled={peserta <= jenis.minimal} onClick={() => aturPeserta(peserta - 1)} className="grid size-9 shrink-0 place-items-center rounded-full bg-secondary text-foreground transition disabled:opacity-40"><Minus className="size-4" /></button>
              <button type="button" aria-label="Tambah peserta" disabled={peserta >= 1000} onClick={() => aturPeserta(peserta + 1)} className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-sky text-brand transition disabled:opacity-40"><Plus className="size-4" /></button>
            </div>
            <button type="submit" className="col-span-2 flex h-14 items-center justify-center gap-2 rounded-2xl bg-brand px-6 text-base font-bold text-primary-foreground shadow-md transition hover:-translate-y-0.5 lg:col-span-1 lg:h-auto">
              <Send className="size-5" />Pesan via WhatsApp
            </button>
          </div>

          <p role="status" className={`mt-3 text-xs leading-5 ${kurang ? "font-semibold text-destructive" : "text-muted-foreground"}`}>
            {kurang
              ? `${jenis.label} minimal ${jenis.minimal} orang.`
              : lama
                ? <><span className="mr-2 inline-block rounded-full bg-brand-sky px-2.5 py-0.5 font-bold text-brand-navy">{lama.label}</span>Tim Nempo membalas dengan rekomendasi tujuan dan penawarannya.</>
                : "Tanggal boleh dikosongkan kalau masih fleksibel."}
          </p>
        </div>
      </form>
    </div>
  );
}
