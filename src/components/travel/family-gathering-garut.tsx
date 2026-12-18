import { useEffect, useRef, useState, type FormEvent } from "react";
import type React from "react";
import { ArrowRight, BedDouble, CalendarDays, CalendarCheck, Users, Minus, Plus, X, ChevronLeft, ChevronRight, Building2, Bus, Camera, Check, CupSoda, Flag, Fuel, HeartPulse, MapPin, MessageCircle, Mountain, Send, Route, Ticket, Trees, Utensils, type LucideIcon } from "lucide-react";
import coverUrl from "@/assets/family-gathering-garut.webp";
import { hand, Reveal } from "@/components/eo-style";
import { Button } from "@/components/ui/button";
import { FgRundown } from "@/components/travel/fg-rundown";
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerTitle } from "@/components/ui/drawer";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { familyGathering as fg, fgItinerary, fgBerangkatSetelahPulang, fgKota, fgLama, fgPulangSetelahBerangkat, fgRombongan, fgSaran, fgTeks, fgTeksPeserta, fgTotalPeserta, waFamilyGatheringUrl, type FgKota, type FgPeserta, type FgRombongan } from "@/data/family-gathering-garut";

// Satu ukuran untuk semua kolom: tinggi 48px, lebar penuh, dan kolom tanggal mengikuti lebar kolom di iPhone.
const inputClass = "block h-12 min-w-0 w-full max-w-full rounded-md border border-input bg-background px-3 text-left text-base text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary";
const areaClass = "block min-h-24 min-w-0 w-full max-w-full rounded-md border border-input bg-background p-3 text-base text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary";
const labelClass = "mb-2 block text-sm font-semibold leading-5";
const chip = (on: boolean) => `flex items-start gap-2.5 rounded-xl border px-3 py-2.5 text-left text-sm transition ${on ? "border-primary bg-primary/10" : "border-border bg-background hover:border-brand/40"}`;
const box = (on: boolean) => `mt-0.5 grid size-4 shrink-0 place-items-center rounded border ${on ? "border-primary bg-primary text-primary-foreground" : "border-input"}`;
const ikonFasilitas: LucideIcon[] = [Bus, Fuel, Flag, CupSoda, Utensils, BedDouble, Ticket, Camera, HeartPulse];
const ikonKota: Record<FgKota["id"], LucideIcon> = { garut: Mountain, bandung: Building2, bogor: Trees };
const caraKerja = [
  { icon: MapPin, judul: "Pilih kota & tujuan", ket: "Pilih kota di atas, lalu ketuk tempat yang mau dikunjungi." },
  { icon: Send, judul: "Kirim ke WhatsApp", ket: "Pilihanmu tersusun rapi dalam satu pesan." },
  { icon: Route, judul: "Nempo yang menyusun", ket: "Rute, jadwal, dan penawaran dikirim balik." },
];
const Langkah = ({ n, children }: { n: number; children: React.ReactNode }) => (
  <span className="flex items-center gap-3 text-xl font-bold text-brand-navy"><span className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-navy text-base text-primary-foreground">{n}</span><span className="min-w-0">{children}</span></span>
);
const baris = "flex items-center gap-3 border-b border-dashed border-border py-3 focus-within:border-brand";
const ikonBaris = "size-6 shrink-0 text-brand";
const labelBaris = "block text-xs font-medium leading-4 text-muted-foreground";
const polos = "block h-9 w-full min-w-0 max-w-full bg-transparent text-base font-bold text-foreground outline-hidden placeholder:font-normal placeholder:text-muted-foreground";
const toggle = (list: string[], name: string) => (list.includes(name) ? list.filter((x) => x !== name) : [...list, name]);

/** Paket Family Gathering City Tour: pelanggan memilih kota dan tujuan, lalu formulir membuka WhatsApp Nempo. */
export function FamilyGatheringGarut() {
  const [kotaId, setKotaId] = useState<FgKota["id"]>("garut");
  const [nama, setNama] = useState("");
  const [jenis, setJenis] = useState<FgRombongan["id"]>("perusahaan");
  const [instansi, setInstansi] = useState("");
  const [peserta, setPeserta] = useState<FgPeserta>({ dewasa: 0, anak: 0, balita: 0 });
  const [bukaPeserta, setBukaPeserta] = useState(false);
  const [kurangPeserta, setKurangPeserta] = useState(false);
  const [berangkat, setBerangkat] = useState("");
  const [pulang, setPulang] = useState("");
  const [jemput, setJemput] = useState("");
  const [tujuan, setTujuan] = useState<string[]>([]);
  const [grup, setGrup] = useState(0);
  const [kegiatan, setKegiatan] = useState<string[]>([]);
  const [tujuanLain, setTujuanLain] = useState("");
  const [catatan, setCatatan] = useState("");
  const rel = useRef<HTMLUListElement>(null);
  const [jalan, setJalan] = useState(false);
  const disentuh = useRef(0);
  const sentuh = () => { disentuh.current = Date.now(); };
  const geser = (arah: 1 | -1) => { sentuh(); rel.current?.scrollBy({ left: arah * rel.current.clientWidth * 0.8, behavior: "smooth" }); };
  // Mulai berjalan setelah halaman tampil, kecuali pengunjung meminta gerakan dikurangi.
  useEffect(() => { setJalan(!window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);
  // Maju satu kartu tiap 3 detik dan kembali ke awal di ujung; berhenti sebentar selagi pengunjung menggeser sendiri.
  useEffect(() => {
    if (!jalan) return;
    const id = setInterval(() => {
      const el = rel.current;
      if (!el || Date.now() - disentuh.current < 5000) return;
      const kartu = el.firstElementChild as HTMLElement | null;
      const langkah = (kartu?.offsetWidth ?? 160) + 12;
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 8) el.scrollTo({ left: 0, behavior: "smooth" });
      else el.scrollBy({ left: langkah, behavior: "smooth" });
    }, 3000);
    return () => clearInterval(id);
  }, [jalan]);
  const kota = fgKota(kotaId);
  const total = fgTotalPeserta(peserta);
  const aturPeserta = (id: keyof FgPeserta, n: number) => { setKurangPeserta(false); setPeserta((p) => ({ ...p, [id]: Math.max(0, Math.min(1000, Number.isFinite(n) ? Math.floor(n) : 0)) })); };
  const rombongan = fgRombongan(jenis);
  // Ganti kota: pilihan tujuan dan kegiatan kota sebelumnya dikosongkan.
  const grupAktif = Math.min(grup, kota.kelompok.length - 1);
  const gantiKota = (id: FgKota["id"]) => { if (id === kotaId) return; setKotaId(id); setTujuan([]); setKegiatan([]); setGrup(0); };
  // Lama perjalanan mengikuti tanggal; sebelum tanggal diisi, gambaran acara memakai contoh 2 hari.
  const lama = fgLama(berangkat, pulang);
  const hari = lama?.hari ?? 2;
  const itinerary = fgItinerary(hari);
  // Tanggal pulang tidak boleh lebih awal dari berangkat.
  const gantiBerangkat = (v: string) => { setBerangkat(v); setPulang((p) => fgPulangSetelahBerangkat(v, p)); };
  // Tanggal pulang selalu bisa diisi dan tetap tampil; berangkat ikut menyesuaikan bila kosong atau lebih lambat.
  const gantiPulang = (v: string) => { setPulang(v); setBerangkat((b) => fgBerangkatSetelahPulang(v, b)); };

  // Tidak ada yang disimpan: formulir langsung membuka WhatsApp Nempo dari klik ini.
  const kirim = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Jumlah peserta diisi lewat lembar pilihan, jadi dicek di sini: kurang dari minimal membuka lembarnya.
    if (total < fg.minimalPeserta) { setKurangPeserta(true); setBukaPeserta(true); return; }
    window.open(waFamilyGatheringUrl({ nama, jenis, instansi, kota: kotaId, berangkat, pulang, peserta, jemput, tujuan, kegiatan, tujuanLain, catatan }), "_blank", "noopener,noreferrer");
  };

  return (
    <>
    <section className="bg-brand-sky/40">
      <div className="relative">
        <img src={coverUrl} alt="Rombongan keluarga berfoto di atas jeep dengan latar pegunungan" className="h-72 w-full object-cover object-[center_35%] sm:h-96 lg:h-[34rem]" fetchPriority="high" width={1280} height={960} />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-brand-navy via-brand-navy/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 px-5 pb-12 text-primary-foreground sm:px-8 sm:pb-20">
          <div className="mx-auto max-w-3xl">
            <p className={`${hand} text-lg text-brand-sky sm:text-2xl`}>{fg.catatanTangan}</p>
            <h1 className="text-2xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">Family Gathering <span className="text-brand-sky">City Tour</span></h1>
          </div>
        </div>
      </div>
      <div className="relative -mt-8 px-4 sm:-mt-14 sm:px-8">
        <div role="group" aria-label="Cari paket Family Gathering" data-no-deer className="mx-auto max-w-3xl overflow-hidden rounded-3xl bg-card text-foreground shadow-2xl">
          <div className="px-4 pb-5 pt-1 sm:px-7 sm:pb-7">
            <div className={baris}>
              <Bus className={ikonBaris} />
              <div className="min-w-0 flex-1"><label htmlFor="fg-jemput" className={labelBaris}>Titik jemput (opsional)</label><input id="fg-jemput" form="susun" maxLength={120} className={polos} placeholder="Berangkat dari mana?" value={jemput} onChange={(e) => setJemput(e.target.value)} /></div>
            </div>
            <div role="group" aria-label="Mau ke kota mana?" className={baris}>
              <MapPin className={ikonBaris} />
              <div className="min-w-0 flex-1">
                <p className={labelBaris}>Mau ke kota mana?</p>
                <div className="mt-1.5 grid grid-cols-3 gap-2">
                  {fg.kota.map((k) => { const Ikon = ikonKota[k.id]; const on = kotaId === k.id; return (
                    <button key={k.id} type="button" aria-pressed={on} onClick={() => gantiKota(k.id)} className={`flex h-11 min-w-0 items-center justify-center gap-1.5 rounded-full border px-2 text-sm font-bold transition ${on ? "border-brand-navy bg-brand-navy text-primary-foreground shadow-md" : "border-border bg-background hover:border-brand/50"}`}>
                      <Ikon className="hidden size-4 shrink-0 sm:block" />{k.nama}
                    </button>
                  ); })}
                </div>
                <p className="mt-1.5 text-xs leading-5 text-muted-foreground" aria-live="polite">{kota.ket}</p>
              </div>
            </div>
            <div role="group" aria-label="Tanggal perjalanan" className="grid grid-cols-2 gap-4 sm:gap-6">
              <div className={baris}>
                <CalendarDays className={`${ikonBaris} hidden sm:block`} />
                <div className="min-w-0 flex-1"><label htmlFor="fg-berangkat" className={labelBaris}>Berangkat</label><input id="fg-berangkat" form="susun" type="date" className={`${polos} appearance-none text-left`} value={berangkat} onChange={(e) => gantiBerangkat(e.target.value)} /></div>
              </div>
              <div className={baris}>
                <CalendarCheck className={`${ikonBaris} hidden sm:block`} />
                <div className="min-w-0 flex-1"><label htmlFor="fg-pulang" className={labelBaris}>Pulang</label><input id="fg-pulang" form="susun" type="date" min={berangkat || undefined} className={`${polos} appearance-none text-left`} value={pulang} onChange={(e) => gantiPulang(e.target.value)} /></div>
              </div>
            </div>
            <p aria-live="polite" className="mt-2 text-xs leading-5 text-muted-foreground">
              {lama ? <><span className="mr-2 inline-block rounded-full bg-brand-sky px-2.5 py-0.5 font-bold text-brand-navy">{lama.label}</span>{fgSaran(lama.hari)}</> : pulang ? "Tanggal pulang sudah tersimpan. Isi lagi tanggal berangkat supaya tanggalnya ikut terkirim." : "Isi tanggal berangkat dan pulang, lamanya dihitung otomatis. Boleh dikosongkan kalau tanggalnya masih fleksibel."}
            </p>
            <button type="button" aria-haspopup="dialog" aria-label={`Jumlah peserta: ${total ? fgTeksPeserta(peserta) : "belum diisi"}`} onClick={() => setBukaPeserta(true)} className={`${baris} w-full text-left`}>
              <Users className={ikonBaris} />
              <span className="min-w-0 flex-1"><span className={labelBaris}>Jumlah peserta</span><span className={`block truncate py-1.5 text-base ${total ? "font-bold text-foreground" : "text-muted-foreground"}`}>{total ? fgTeksPeserta(peserta) : "Ketuk untuk mengisi"}</span></span>
              <ChevronRight className="size-5 shrink-0 text-muted-foreground" />
            </button>
            <a href="#tujuan" className="mt-5 flex h-14 items-center justify-center gap-2 rounded-full bg-brand px-5 text-base font-bold text-primary-foreground shadow-lg transition hover:-translate-y-0.5">Cari tujuan di {kota.nama}<ArrowRight className="size-5" /></a>
          </div>
        </div>
        <p className="mx-auto mt-6 max-w-2xl text-center text-sm leading-6 text-muted-foreground">{fg.deskripsi}</p>
      </div>
    </section>
    <Drawer open={bukaPeserta} onOpenChange={setBukaPeserta} shouldScaleBackground={false}>
      <DrawerContent className="mx-auto max-w-md rounded-t-3xl border-0 bg-card pb-[max(1rem,env(safe-area-inset-bottom))] text-foreground">
        <div className="flex items-center gap-3 border-b border-border px-5 py-4">
          <DrawerClose aria-label="Tutup" className="grid size-9 shrink-0 place-items-center rounded-full text-foreground hover:bg-secondary"><X className="size-5" /></DrawerClose>
          <DrawerTitle className="text-lg font-extrabold tracking-wide text-brand-navy">TAMBAHKAN PESERTA</DrawerTitle>
        </div>
        <DrawerDescription className="sr-only">Isi jumlah peserta dewasa, anak, dan balita.</DrawerDescription>
        <ul className="px-5">
          {fg.usia.map((u) => { const n = peserta[u.id]; return (
            <li key={u.id} className="flex items-center gap-3 border-b border-border py-4">
              <span className="min-w-0 flex-1"><span className="block text-base font-bold">{u.label}</span><span className="block text-xs text-muted-foreground">{u.ket}</span></span>
              <button type="button" aria-label={`Kurangi ${u.label}`} disabled={n <= 0} onClick={() => aturPeserta(u.id, n - 1)} className="grid size-11 shrink-0 place-items-center rounded-full bg-secondary text-foreground transition disabled:opacity-40"><Minus className="size-5" /></button>
              <input aria-label={`Jumlah ${u.label}`} type="number" inputMode="numeric" min={0} max={1000} value={n === 0 ? "" : n} placeholder="0" onChange={(e) => aturPeserta(u.id, Number(e.target.value))} className="h-11 w-14 shrink-0 rounded-lg bg-transparent text-center text-lg font-bold text-foreground outline-hidden placeholder:text-foreground focus:bg-secondary [appearance:textfield]" />
              <button type="button" aria-label={`Tambah ${u.label}`} disabled={n >= 1000} onClick={() => aturPeserta(u.id, n + 1)} className="grid size-11 shrink-0 place-items-center rounded-full bg-brand-sky text-brand transition disabled:opacity-40"><Plus className="size-5" /></button>
            </li>
          ); })}
        </ul>
        <div className="px-5 pt-4">
          <p role="status" className={`mb-3 text-center text-sm ${kurangPeserta && total < fg.minimalPeserta ? "font-semibold text-destructive" : "text-muted-foreground"}`}>
            {total < fg.minimalPeserta ? `Isi dulu jumlah pesertanya, minimal ${fg.minimalPeserta} orang. Angkanya juga bisa diketik langsung.` : `Total ${fgTeksPeserta(peserta)}`}
          </p>
          <DrawerClose className="flex h-14 w-full items-center justify-center rounded-full bg-brand text-base font-bold text-primary-foreground shadow-lg">Selesai</DrawerClose>
        </div>
      </DrawerContent>
    </Drawer>
    <section id="family-gathering" className="bg-brand-sky/40 px-5 py-8 sm:px-8 sm:py-10">
      <div className="mx-auto max-w-6xl">
        <ol className="grid gap-3 sm:grid-cols-3">
          {caraKerja.map((c, i) => (
            <li key={c.judul} className="relative flex items-start gap-3 rounded-2xl border border-border bg-card p-4 shadow-lg">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-sky text-brand-navy"><c.icon className="size-5" /></span>
              <span className="min-w-0"><span className="block text-xs font-bold tracking-wide text-primary">LANGKAH {i + 1}</span><span className="block font-bold text-brand-navy">{c.judul}</span><span className="block text-xs leading-5 text-muted-foreground">{c.ket}</span></span>
            </li>
          ))}
        </ol>

        <Reveal delay={80}>
          <div className="mt-8">
            <div className="flex items-end justify-between gap-3">
              <div className="min-w-0">
                <h2 className="text-2xl font-extrabold tracking-tight text-brand-navy sm:text-3xl">Semua sudah diurus</h2>
                <p className="mt-1 text-sm text-muted-foreground">Rombongan tinggal datang dan menikmati perjalanannya.</p>
              </div>
              <div className="hidden shrink-0 gap-2 sm:flex">
                <button type="button" aria-label="Fasilitas sebelumnya" onClick={() => geser(-1)} className="hidden size-10 place-items-center rounded-full border border-border bg-card text-brand-navy transition hover:bg-secondary sm:grid"><ChevronLeft className="size-5" /></button>
                <button type="button" aria-label="Fasilitas berikutnya" onClick={() => geser(1)} className="hidden size-10 place-items-center rounded-full border border-border bg-card text-brand-navy transition hover:bg-secondary sm:grid"><ChevronRight className="size-5" /></button>
              </div>
            </div>
            <ul ref={rel} aria-label="Fasilitas paket" onPointerDown={sentuh} onTouchMove={sentuh} onWheel={sentuh} className="scrollbar-hide -mx-5 mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-5 px-5 pb-2 sm:-mx-8 sm:scroll-px-8 sm:px-8">
              {fg.fasilitas.map((f, i) => { const Ikon = ikonFasilitas[i] ?? Check; return (
                <li key={f} className="flex w-40 shrink-0 snap-start flex-col gap-2 rounded-2xl border border-border bg-card p-3.5 text-sm leading-5 sm:w-48">
                  <span className="grid size-9 place-items-center rounded-lg bg-primary/10 text-primary"><Ikon className="size-5" /></span>{f}
                </li>
              ); })}
              <li className="flex w-64 shrink-0 snap-start flex-col gap-2 rounded-2xl bg-brand-navy p-3.5 text-xs leading-5 text-primary-foreground"><MapPin className="size-5 shrink-0 text-brand-sky" />{fg.jemput}</li>
            </ul>
          </div>
        </Reveal>

        <form id="susun" aria-label="Pesan Family Gathering" data-no-deer onSubmit={kirim} className="mt-8 scroll-mt-24 rounded-3xl border border-border bg-card p-5 shadow-xl sm:p-8">
          <p className="text-xs font-bold tracking-wide text-primary">SUSUN SENDIRI</p>
          <h2 className="mb-6 mt-1 text-2xl font-extrabold tracking-tight text-brand-navy sm:text-3xl">Rancang perjalanan rombonganmu</h2>
          <fieldset id="tujuan" className="min-w-0 scroll-mt-24">
            <legend><Langkah n={1}>Pilih tujuan di {kota.nama}</Langkah></legend>
            <p className="mt-1 text-xs leading-5 text-muted-foreground">Ketuk tujuan yang kamu mau, boleh lebih dari satu. {fg.requestNote}</p>
            <div role="tablist" aria-label="Jenis tempat" className="-mx-1 mt-4 flex gap-2 overflow-x-auto px-1 pb-2 [scrollbar-width:none]">
              {kota.kelompok.map((k, i) => { const on = i === grupAktif; const n = k.tujuan.filter((t) => tujuan.includes(t.nama)).length; return (
                <button key={k.judul} type="button" role="tab" id={`fg-tab-${i}`} aria-selected={on} aria-controls="fg-panel-tujuan" onClick={() => setGrup(i)} className={`flex h-10 shrink-0 items-center gap-1.5 rounded-full border px-4 text-sm font-bold transition ${on ? "border-brand-navy bg-brand-navy text-primary-foreground" : "border-border bg-background text-brand-navy hover:border-brand/40"}`}>
                  {k.judul}
                  {n > 0 && <span className={`grid h-5 min-w-5 place-items-center rounded-full px-1 text-[11px] ${on ? "bg-primary-foreground text-brand-navy" : "bg-primary text-primary-foreground"}`}>{n}</span>}
                </button>
              ); })}
            </div>
            <div id="fg-panel-tujuan" role="tabpanel" aria-labelledby={`fg-tab-${grupAktif}`} className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {(kota.kelompok[grupAktif]?.tujuan ?? []).map((t) => { const on = tujuan.includes(t.nama); return (
                <button type="button" key={t.nama} aria-pressed={on} onClick={() => setTujuan((p) => toggle(p, t.nama))} className={chip(on)}>
                  <span className={box(on)}>{on && <Check className="size-3" strokeWidth={3} />}</span>
                  <span className="min-w-0"><span className="block font-semibold">{t.nama}</span><span className="block text-xs text-muted-foreground">{t.ket}</span></span>
                </button>
              ); })}
            </div>
            <p className="mt-3 flex flex-wrap items-center gap-2 text-xs text-muted-foreground" aria-live="polite">
              <span>{tujuan.length ? `${tujuan.length} tujuan dipilih` : "Belum ada tujuan dipilih. Boleh dikosongkan kalau mau minta rekomendasi."}</span>
              {tujuan.length > 0 && <button type="button" className="font-semibold text-primary underline-offset-2 hover:underline" onClick={() => setTujuan([])}>Hapus semua</button>}
            </p>
            <div className="mt-4"><label htmlFor="fg-lain" className={labelClass}>Tujuan lain (opsional)</label><input id="fg-lain" maxLength={200} className={inputClass} placeholder="Tulis tujuan lain yang kamu mau" value={tujuanLain} onChange={(e) => setTujuanLain(e.target.value)} /></div>
          </fieldset>

          <fieldset className="mt-7">
            <legend><Langkah n={2}>Kegiatan tambahan <span className="text-sm font-medium text-muted-foreground">(opsional)</span></Langkah></legend>
            <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {kota.kegiatan.map((k) => { const on = kegiatan.includes(k); return (
                <button type="button" key={k} aria-pressed={on} onClick={() => setKegiatan((p) => toggle(p, k))} className={chip(on)}>
                  <span className={box(on)}>{on && <Check className="size-3" strokeWidth={3} />}</span><span className="min-w-0 font-semibold">{k}</span>
                </button>
              ); })}
            </div>
          </fieldset>

          <div className="mt-7 grid gap-6 lg:grid-cols-[1fr_1.2fr]">
            <div className="rounded-2xl bg-secondary p-4 sm:p-5">
              <FgRundown minta={{ jenis, kota: kotaId, berangkat, pulang, peserta, tujuan, kegiatan, jemput }} onButuhPeserta={() => { setKurangPeserta(true); setBukaPeserta(true); }}>
              <h3 className="font-semibold">Gambaran acara · {kota.nama} {lama ? lama.label : "(contoh 2 Hari 1 Malam)"}</h3>
              {itinerary.map((h) => (
                <div key={h.hari} className="mt-3">
                  {(itinerary.length > 1) && <p className="text-xs font-bold tracking-wide text-primary">{h.hari.toUpperCase()}</p>}
                  <ol className="ml-1.5 mt-2 space-y-2.5 border-l-2 border-dashed border-primary/40 pl-4 text-sm text-muted-foreground">{h.acara.map((a) => <li key={a} className="relative"><span aria-hidden className="absolute -left-[22px] top-1.5 size-2.5 rounded-full bg-primary ring-4 ring-secondary" />{fgTeks(a, kota)}</li>)}</ol>
                </div>
              ))}
              </FgRundown>
            </div>

            <div>
              <h3><Langkah n={3}>Kenalkan rombonganmu</Langkah></h3>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">Supaya tim Nempo bisa menyapa dan menyiapkan penawaran atas nama yang tepat.</p>
              <div role="group" aria-label="Rombongan dari mana?" className="mt-4">
                <p className={labelClass}>Rombongan dari mana?</p>
                <div className="grid grid-cols-2 gap-2">
                  {fg.rombongan.map((r) => { const on = jenis === r.id; return (
                    <button key={r.id} type="button" aria-pressed={on} onClick={() => setJenis(r.id)} className={`h-11 min-w-0 rounded-full border px-2 text-sm font-bold transition ${on ? "border-brand-navy bg-brand-navy text-primary-foreground" : "border-border bg-background text-brand-navy hover:border-brand/40"}`}>{r.label}</button>
                  ); })}
                </div>
              </div>
              <div className="mt-4 min-w-0"><label htmlFor="fg-instansi" className={labelClass}>{rombongan.namaLabel}</label><input id="fg-instansi" required={rombongan.wajib} maxLength={100} className={inputClass} placeholder={rombongan.contoh} value={instansi} onChange={(e) => setInstansi(e.target.value)} /></div>
              <div className="mt-4 min-w-0"><label htmlFor="fg-nama" className={labelClass}>Nama penanggung jawab</label><input id="fg-nama" required maxLength={80} className={inputClass} placeholder="Nama yang bisa kami hubungi" value={nama} onChange={(e) => setNama(e.target.value)} /></div>
              <div className="mt-4"><label htmlFor="fg-catatan" className={labelClass}>Ada yang perlu kami tahu? (opsional)</label><textarea id="fg-catatan" rows={2} maxLength={1000} className={areaClass} placeholder="Misal: ada lansia atau balita, pilihan menu makan, tema acara, atau kebutuhan khusus lainnya" value={catatan} onChange={(e) => setCatatan(e.target.value)} /></div>
              <div aria-live="polite" aria-label="Ringkasan pilihan" role="group" className="relative mt-5 overflow-hidden rounded-2xl bg-brand-navy p-4 text-primary-foreground">
                <span aria-hidden className="absolute -left-3 top-[4.25rem] size-6 rounded-full bg-card" />
                <span aria-hidden className="absolute -right-3 top-[4.25rem] size-6 rounded-full bg-card" />
                <div className="flex items-end justify-between gap-3">
                  <div className="min-w-0"><p className="text-[11px] font-bold tracking-widest text-brand-sky">TIKET RENCANA</p><p className="truncate text-2xl font-extrabold leading-tight">{kota.nama}</p></div>
                  <p className="shrink-0 text-right text-sm font-semibold">{lama?.label ?? "Tanggal fleksibel"}<span className="block text-xs font-normal text-primary-foreground/80">{total ? `${total} orang` : "peserta belum diisi"}</span></p>
                </div>
                <div className="mt-4 border-t-2 border-dashed border-primary-foreground/30 pt-3">
                  {tujuan.length || kegiatan.length ? (
                    <ul className="flex flex-wrap gap-1.5">{[...tujuan, ...kegiatan].map((t) => <li key={t} className="rounded-full bg-primary-foreground/15 px-2.5 py-1 text-xs">{t}</li>)}</ul>
                  ) : <p className="text-xs leading-5 text-primary-foreground/85">Belum ada tujuan dipilih. Tim Nempo akan memberi rekomendasi.</p>}
                </div>
              </div>
              <Button type="submit" size="lg" className="mt-4 w-full"><MessageCircle />Kirim pilihan ke WhatsApp<ArrowRight /></Button>
              <p className="mt-3 text-xs leading-5 text-muted-foreground">{fg.hargaNote}</p>
            </div>
          </div>
        </form>

        <div className="mt-6 rounded-3xl border border-border bg-card px-5 py-2 sm:px-6">
          <Accordion type="single" collapsible>
            <AccordionItem value="bawaan" className="border-0">
              <AccordionTrigger className="text-left text-base font-semibold">Perlengkapan yang sebaiknya dibawa</AccordionTrigger>
              <AccordionContent>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {fg.perlengkapan.map((p) => <div key={p.judul}><p className="text-sm font-semibold">{p.judul}</p><ul className="mt-2 list-disc space-y-1 pl-4 text-sm leading-6 text-muted-foreground">{p.isi.map((x) => <li key={x}>{x}</li>)}</ul></div>)}
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </section>
    </>
  );
}
