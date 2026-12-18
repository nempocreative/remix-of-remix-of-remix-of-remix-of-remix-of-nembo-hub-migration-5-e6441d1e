import { useState, type FormEvent } from "react";
import { ArrowRight, Bus, CalendarCheck, CalendarDays, BedDouble, Check, ChevronDown, ChevronRight, Compass, MapPin, Users, UsersRound, type LucideIcon } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { PesertaDrawer, batasPeserta } from "@/components/travel/peserta-drawer";
import { familyGathering as fg, fgBerangkatSetelahPulang, fgKota, fgLama, fgPulangSetelahBerangkat, fgTeksPeserta, fgTotalPeserta, type FgKota, type FgPeserta } from "@/data/family-gathering-garut";
import { jenisPerjalanan, jenisPerjalananById, pilihanMenginap, rapikanTujuanLain, tujuanPerjalanan, waPerjalananUrl, type JenisPerjalanan } from "@/data/pesan-perjalanan";

const ikonJenis: Record<JenisPerjalanan["id"], LucideIcon> = { "family-gathering": UsersRound, "city-tour": Bus, trip: Compass };
const sel = "flex min-w-0 items-center gap-2.5 bg-card px-3 py-2 text-left transition-colors focus-within:bg-brand-sky lg:flex-1 lg:px-4 lg:py-2.5";
const ikonSel = "size-[18px] shrink-0 text-brand";
const labelSel = "block text-[11px] font-semibold leading-4 text-muted-foreground";
const isiSel = "block h-6 w-full min-w-0 max-w-full appearance-none bg-transparent text-left text-sm font-bold text-foreground outline-hidden";
const nilaiSel = "block truncate text-sm leading-6";

/** Kartu pemesanan perjalanan di beranda: pilih jenis, kota, tanggal, dan jumlah peserta, lalu tombolnya langsung membuka WhatsApp Nempo. Tidak ada yang disimpan. */
export function HomeTripBooking() {
  const [jenisId, setJenisId] = useState<JenisPerjalanan["id"]>("family-gathering");
  const [kotaId, setKotaId] = useState<FgKota["id"]>("garut");
  const [berangkat, setBerangkat] = useState("");
  const [pulang, setPulang] = useState("");
  const [tujuan, setTujuan] = useState<string[]>([]);
  const [tujuanLain, setTujuanLain] = useState("");
  const [bukaTujuan, setBukaTujuan] = useState(false);
  const [menginap, setMenginap] = useState("");
  const [peserta, setPeserta] = useState<FgPeserta>({ dewasa: 0, anak: 0, balita: 0 });
  const [bukaPeserta, setBukaPeserta] = useState(false);
  const [kurang, setKurang] = useState(false);
  const jenis = jenisPerjalananById(jenisId);
  const total = fgTotalPeserta(peserta);
  const kota = fgKota(kotaId);
  const teksTujuan = tujuanPerjalanan({ kota: kotaId, tujuan, tujuanLain }).join(", ");
  const centang = (nama: string) => setTujuan((t) => (t.includes(nama) ? t.filter((n) => n !== nama) : [...t, nama]));
  const lama = jenis.sehari ? null : fgLama(berangkat, pulang);
  const aturPeserta = (id: keyof FgPeserta, n: number) => { setKurang(false); setPeserta((p) => ({ ...p, [id]: batasPeserta(n) })); };
  // Berangkat dan pulang saling menyesuaikan; tanggal yang sudah diisi tidak pernah terhapus oleh kolom lain.
  const gantiBerangkat = (v: string) => { setBerangkat(v); setPulang((p) => fgPulangSetelahBerangkat(v, p)); };
  const gantiPulang = (v: string) => { setPulang(v); setBerangkat((b) => fgBerangkatSetelahPulang(v, b)); };

  const kirim = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Jumlah peserta diisi lewat lembar pilihan: kurang dari minimal membuka lembarnya.
    if (total < jenis.minimal) { setKurang(true); setBukaPeserta(true); return; }
    window.open(waPerjalananUrl({ jenis: jenisId, kota: kotaId, berangkat, pulang, peserta, tujuan, tujuanLain, menginap }), "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <form onSubmit={kirim} aria-label="Pesan perjalanan" className="rounded-3xl border border-border bg-card p-3 shadow-sm sm:p-4">
        <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
          <div role="group" aria-label="Jenis perjalanan" className="flex gap-1 rounded-full bg-brand-sky p-1">
            {jenisPerjalanan.map((j) => { const Ikon = ikonJenis[j.id]; const on = j.id === jenisId; return (
              <button type="button" key={j.id} aria-pressed={on} onClick={() => { setJenisId(j.id); setKurang(false); }} className={`flex h-9 flex-auto items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-3 text-xs font-bold transition-colors sm:px-4 sm:text-sm ${on ? "bg-brand text-primary-foreground shadow-sm" : "text-brand-navy hover:bg-card"}`}>
                <Ikon className="size-4 shrink-0" strokeWidth={2} />{j.label}
              </button>
            ); })}
          </div>
          <div role="group" aria-label="Kota tujuan" className="flex gap-1.5">
            {fg.kota.map((k) => { const on = k.id === kotaId; return (
              <button type="button" key={k.id} aria-pressed={on} onClick={() => { if (k.id !== kotaId) { setKotaId(k.id); setTujuan([]); setTujuanLain(""); } }} className={`h-9 min-w-0 flex-1 truncate rounded-full border px-4 text-xs font-bold transition-colors sm:text-sm lg:flex-none ${on ? "border-brand bg-brand-sky text-brand-navy" : "border-border bg-card text-muted-foreground hover:border-brand/40"}`}>{k.nama}</button>
            ); })}
          </div>
        </div>

        <div className="mt-2.5 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border lg:flex">
          <Popover open={bukaTujuan} onOpenChange={setBukaTujuan}>
            <PopoverTrigger asChild>
              <button type="button" aria-label={`Destinasi di ${kota.nama}: ${teksTujuan || "belum dipilih"}`} className={`${sel} col-span-2 hover:bg-brand-sky lg:flex-[2]`}>
                <MapPin className={ikonSel} />
                <span className="min-w-0 flex-1"><span className={labelSel}>Destinasi di {kota.nama}{tujuan.length > 1 ? ` (${tujuan.length} dipilih)` : ""}</span><span className={`${nilaiSel} ${teksTujuan ? "font-bold text-foreground" : "text-muted-foreground"}`}>{teksTujuan || "Belum tahu, minta rekomendasi"}</span></span>
                <ChevronDown aria-hidden className={`size-4 shrink-0 text-muted-foreground transition-transform ${bukaTujuan ? "rotate-180" : ""}`} />
              </button>
            </PopoverTrigger>
            <PopoverContent align="start" collisionPadding={12} aria-label={`Pilih destinasi di ${kota.nama}`} className="flex max-h-[min(26rem,var(--radix-popover-content-available-height))] w-(--radix-popover-trigger-width) min-w-64 flex-col overflow-hidden rounded-2xl border-border bg-card p-0 text-foreground shadow-xl">
              <p className="border-b border-border px-4 py-2.5 text-xs text-muted-foreground">Boleh pilih lebih dari satu.</p>
              <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 py-1">
                {kota.kelompok.map((g) => (
                  <fieldset key={g.judul} className="py-1">
                    <legend className="px-2 pt-2 pb-1 text-[11px] font-bold uppercase tracking-wide text-muted-foreground">{g.judul}</legend>
                    {g.tujuan.map((t) => { const on = tujuan.includes(t.nama); return (
                      <label key={t.nama} className={`flex min-h-11 cursor-pointer items-center gap-3 rounded-xl px-2 py-2 text-sm transition-colors focus-within:bg-brand-sky hover:bg-secondary ${on ? "font-bold text-brand-navy" : ""}`}>
                        <input type="checkbox" className="peer sr-only" checked={on} onChange={() => centang(t.nama)} />
                        <span aria-hidden className={`grid size-5 shrink-0 place-items-center rounded-md border-2 ${on ? "border-brand bg-brand text-primary-foreground" : "border-border bg-card"}`}>{on && <Check className="size-3.5" strokeWidth={3} />}</span>
                        <span className="min-w-0 flex-1">{t.nama}</span>
                      </label>
                    ); })}
                  </fieldset>
                ))}
              </div>
              <div className="border-t border-border p-3">
                <label htmlFor="home-tujuan-lain" className={labelSel}>Lainnya (tidak ada di daftar)</label>
                <div className="mt-1 flex gap-2">
                  <input id="home-tujuan-lain" type="text" maxLength={100} autoComplete="off" enterKeyHint="done" placeholder="Ketik nama tempatnya" value={tujuanLain} onChange={(e) => setTujuanLain(e.target.value)} onBlur={() => setTujuanLain(rapikanTujuanLain)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); setBukaTujuan(false); } }} className="h-11 min-w-0 flex-1 rounded-xl border border-border bg-card px-3 text-base text-foreground outline-hidden placeholder:text-muted-foreground focus:border-brand" />
                  <button type="button" onClick={() => setBukaTujuan(false)} className="h-11 shrink-0 rounded-full bg-brand px-5 text-sm font-bold text-primary-foreground">Selesai</button>
                </div>
              </div>
            </PopoverContent>
          </Popover>
          <div className={sel}>
            <CalendarDays className={`${ikonSel} hidden sm:block`} />
            <div className="min-w-0 flex-1"><label htmlFor="home-berangkat" className={labelSel}>{jenis.sehari ? "Tanggal" : "Berangkat"}</label><input id="home-berangkat" type="date" className={isiSel} value={berangkat} onChange={(e) => gantiBerangkat(e.target.value)} /></div>
          </div>
          {!jenis.sehari && (
            <div className={sel}>
              <CalendarCheck className={`${ikonSel} hidden sm:block`} />
              <div className="min-w-0 flex-1"><label htmlFor="home-pulang" className={labelSel}>Pulang</label><input id="home-pulang" type="date" min={berangkat || undefined} className={isiSel} value={pulang} onChange={(e) => gantiPulang(e.target.value)} /></div>
            </div>
          )}
          {jenis.menginap && (
            <div className={sel}>
              <BedDouble className={`${ikonSel} hidden sm:block`} />
              <div className="min-w-0 flex-1"><label htmlFor="home-menginap" className={labelSel}>Menginap di</label>
                <select id="home-menginap" className={`${isiSel} cursor-pointer truncate`} value={menginap} onChange={(e) => setMenginap(e.target.value)}>
                  <option value="">Bebas</option>
                  {pilihanMenginap.map((m) => <option key={m} value={m}>{m}</option>)}
                </select>
              </div>
              <ChevronDown aria-hidden className="size-4 shrink-0 text-muted-foreground" />
            </div>
          )}
          <button type="button" aria-haspopup="dialog" aria-label={`Jumlah peserta: ${total ? fgTeksPeserta(peserta) : "belum diisi"}`} onClick={() => setBukaPeserta(true)} className={`${sel} hover:bg-brand-sky`}>
            <Users className={`${ikonSel} hidden sm:block`} />
            <span className="min-w-0 flex-1"><span className={labelSel}>Jumlah peserta</span><span className={`${nilaiSel} ${total ? "font-bold text-foreground" : kurang ? "font-semibold text-destructive" : "text-muted-foreground"}`}>{total ? fgTeksPeserta(peserta) : "Isi jumlah"}</span></span>
            <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
          </button>
        </div>

        <div className="mt-2.5 flex flex-col gap-2 lg:flex-row-reverse lg:items-center lg:justify-between lg:gap-4">
          <button type="submit" className="flex h-11 w-full shrink-0 items-center justify-center gap-2 rounded-full bg-brand px-6 text-sm font-bold text-primary-foreground shadow-sm transition hover:-translate-y-0.5 lg:w-auto">
            Pesan lewat WhatsApp<ArrowRight className="size-4" />
          </button>
          <p role="status" className="text-center text-[11px] leading-4 text-muted-foreground lg:text-left lg:text-xs">
            {lama && <span className="mr-1.5 inline-block rounded-full bg-brand-sky px-2 py-0.5 font-bold text-brand-navy">{lama.label}</span>}{jenis.ket}
          </p>
        </div>
      </form>
      <PesertaDrawer open={bukaPeserta} onOpenChange={setBukaPeserta} peserta={peserta} onAtur={aturPeserta} minimal={jenis.minimal} kurang={kurang} />
    </>
  );
}
