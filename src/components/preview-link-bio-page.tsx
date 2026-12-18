import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Bike,
  CalendarCheck,
  ChevronDown,
  Clock,
  Copy,
  MapPin,
  MessageCircle,
  Play,
  Share2,
  TicketPercent,
  UserPlus,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";

import logoKopiKarsaAsset from "@/assets/digital-preview/linkbio-logo-kopi-karsa.webp";
const logoKopiKarsa = logoKopiKarsaAsset;
import beanLoopAsset from "@/assets/digital-preview/linkbio-bean-loop.mp4";
const beanLoop = beanLoopAsset;
import beansToCupAsset from "@/assets/digital-preview/linkbio-beans-to-cup.mp4";
const beansToCup = beansToCupAsset;
import cupPosterAsset from "@/assets/digital-preview/linkbio-cup-poster.webp";
const cupPoster = cupPosterAsset;
import beanPosterAsset from "@/assets/digital-preview/linkbio-bean-poster.webp";
const beanPoster = beanPosterAsset;
import photoAmericanoAsset from "@/assets/digital-preview/linkbio-americano.webp";
const photoAmericano = photoAmericanoAsset;
import photoCoverAsset from "@/assets/digital-preview/linkbio-cover.webp";
const photoCover = photoCoverAsset;
import photoKentangAsset from "@/assets/digital-preview/linkbio-kentang.webp";
const photoKentang = photoKentangAsset;
import photoKopiAsset from "@/assets/digital-preview/linkbio-kopi.webp";
const photoKopi = photoKopiAsset;
import photoRotiAsset from "@/assets/digital-preview/linkbio-roti.webp";
const photoRoti = photoRotiAsset;
import { NEMPO_CONSULT_URL } from "@/lib/contact";
import { digitalOfferOrderUrl } from "@/data/home-digital-offers";
import { Button } from "@/components/ui/button";
import { DigitalPreviewOrder } from "@/components/digital-preview-order";
const LINK_BIO_SAMPLE = { name: "Kopi Karsa", handle: "@kopikarsa", tagline: "Kopi susu, roti bakar, dan tempat nongkrong di Garut." };
import { InstagramIcon, TikTokIcon } from "@/components/preview-social-icons";

import { isOpenNow, SAMPLE_HOURS } from "@/lib/preview-link-bio-hours";




/** Everything below describes the made-up sample business; names, prices, promo and reviews are illustration only. */
const MENU_TABS = ["Semua", "Kopi", "Camilan"] as const;
type MenuTab = (typeof MENU_TABS)[number];

const SAMPLE_MENU: { name: string; note: string; price: string; photo: string; tab: MenuTab; best?: true }[] = [
  { name: "Kopi susu Karsa", note: "Gula aren, es", price: "18k", photo: photoKopi, tab: "Kopi", best: true },
  { name: "Americano", note: "Panas atau es", price: "15k", photo: photoAmericano, tab: "Kopi" },
  { name: "Roti bakar cokelat keju", note: "Porsi berdua", price: "22k", photo: photoRoti, tab: "Camilan", best: true },
  { name: "Kentang goreng", note: "Sambal bawang", price: "17k", photo: photoKentang, tab: "Camilan" },
];

const PROMO = { title: "Beli 2 kopi, gratis roti bakar", until: "Berlaku sampai hari Minggu", code: "KARSA2" };

const ACTIONS: { label: string; hint: string; icon: LucideIcon; note: string }[] = [
  {
    label: "Reservasi meja",
    hint: "Pilih tanggal dan jumlah orang",
    icon: CalendarCheck,
    note: "Di link bio usahamu, tombol ini membuka pemesanan meja lewat WhatsApp.",
  },
  {
    label: "Pesan antar",
    hint: "GoFood · GrabFood · ShopeeFood",
    icon: Bike,
    note: "Di link bio usahamu, tombol ini membuka toko usahamu di aplikasi pesan antar.",
  },
  {
    label: "Petunjuk arah ke lokasi",
    hint: "Jl. Cimanuk No. 12, Garut",
    icon: MapPin,
    note: "Di link bio usahamu, tombol ini membuka lokasi usahamu di Google Maps.",
  },
];

const GALLERY = [
  { src: photoCover, alt: "Suasana dalam kafe dengan meja kayu dan lampu gantung", wide: true },
  { src: photoKopi, alt: "Segelas es kopi susu gula aren", wide: false },
  { src: photoRoti, alt: "Roti bakar cokelat keju di piring", wide: false },
  { src: photoKentang, alt: "Semangkuk kentang goreng dengan sambal", wide: false },
];

const REVIEWS = [
  { name: "Rani", text: "Kopi susunya pas, tempatnya adem buat kerja." },
  { name: "Dimas", text: "Roti bakarnya tebal, porsinya cukup berdua." },
  { name: "Salsa", text: "Parkir gampang dan pelayanannya ramah." },
];

const FAQ = [
  { q: "Ada Wi-Fi dan stopkontak?", a: "Ada, gratis untuk pelanggan di semua meja dalam." },
  { q: "Bisa bayar pakai QRIS?", a: "Bisa. Tunai, QRIS, dan kartu debit diterima." },
  { q: "Bisa untuk acara kecil?", a: "Bisa sampai 25 orang. Hubungi lewat WhatsApp untuk pesan tempat." },
];

const NOTES = {
  whatsapp: "Di link bio usahamu, tombol ini langsung membuka WhatsApp usahamu.",
  contact: "Di link bio usahamu, tombol ini menyimpan nomor usahamu ke kontak pelanggan.",
  instagram: "Di link bio usahamu, tombol ini membuka Instagram usahamu.",
  tiktok: "Di link bio usahamu, tombol ini membuka TikTok usahamu.",
  order: "Di link bio usahamu, pesanan menu ini langsung terkirim ke WhatsApp usahamu.",
  subscribe: "Di link bio usahamu, nomor ini masuk ke daftar pelanggan yang dikabari promo.",
} as const;


const ROW_BUTTON =
  "flex min-h-14 w-full items-center gap-3 rounded-2xl px-4 py-2.5 text-left text-sm font-semibold transition-transform duration-200 active:scale-[0.98] motion-reduce:transition-none";
const SECTION_TITLE = "creator-bio-shine creator-bio-shine-primary font-sans text-xs font-bold uppercase text-primary";

export default function LinkBioSamplePage() {
  const [note, setNote] = useState("");
  const [tab, setTab] = useState<MenuTab>("Semua");
  const [open, setOpen] = useState<boolean | null>(null);
  const noteTimer = useRef<number | undefined>(undefined);
  const bannerRef = useRef<HTMLVideoElement>(null);
  const coverRef = useRef<HTMLVideoElement>(null);

  // This page sits outside SiteShell, so it resets the scroll position itself when opened from mid-page.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    setOpen(isOpenNow(new Date()));
    return () => window.clearTimeout(noteTimer.current);
  }, []);

  // Both clips play only while on screen, and never for visitors who prefer reduced motion.
  useEffect(() => {
    const videos = [bannerRef.current, coverRef.current].filter((video) => video !== null);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      for (const video of videos) video.pause();
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const video = entry.target as HTMLVideoElement;
        if (entry.isIntersecting) void video.play().catch(() => {});
        else video.pause();
      }
    });
    for (const video of videos) observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const say = (text: string) => {
    setNote(text);
    window.clearTimeout(noteTimer.current);
    noteTimer.current = window.setTimeout(() => setNote(""), 5000);
  };

  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title: LINK_BIO_SAMPLE.name, url });
      else {
        await navigator.clipboard.writeText(url);
        say("Tautan halaman ini sudah disalin.");
      }
    } catch {
      // Sharing was cancelled or blocked; nothing to report.
    }
  };

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(PROMO.code);
      say(`Kode ${PROMO.code} sudah disalin.`);
    } catch {
      say(`Kode promonya: ${PROMO.code}`);
    }
  };

  const subscribe = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.currentTarget.reset();
    say(NOTES.subscribe);
  };

  const menu = SAMPLE_MENU.filter((item) => tab === "Semua" || item.tab === tab);

  return (
    <div className="public-digital-preview creator-bean-pattern flex min-h-dvh flex-col bg-pv-latte">
      <a href="#konten-utama" className="creator-skip-link">
        Lompat ke konten utama
      </a>
      <header className="bg-pv-ink text-pv-ink-foreground">
        <div className="mx-auto flex w-full max-w-md items-center justify-between gap-3 px-4 py-2.5 text-xs">
          <Link to="/" hash="layanan-nempo" className="inline-flex min-h-9 items-center gap-1.5 font-semibold">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Kembali
          </Link>
          <p className="min-w-0 text-right opacity-80">Link bio · nama usaha hanya ilustrasi</p>
        </div>
      </header>

      <main id="konten-utama" tabIndex={-1} className="mx-auto w-full max-w-md flex-1 px-4 pb-10 pt-4">
        <div
          className="creator-bean-pattern overflow-hidden rounded-[2rem] bg-pv-latte-soft shadow-xl"
          style={{ "--bean-opacity": 0.09 } as CSSProperties}
        >
          <div className="relative aspect-video bg-pv-ink">
            {/* AI-made clip: coffee beans swirl into a Kopi Karsa cup. The poster is the finished cup, which reduced motion keeps. */}
            <video
              ref={bannerRef}
              src={beansToCup}
              poster={cupPoster}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              width={960}
              height={540}
              aria-hidden="true"
              tabIndex={-1}
              className="h-full w-full object-cover"
            />
            <button
              type="button"
              onClick={share}
              aria-label="Bagikan halaman ini"
              className="absolute right-3 top-3 grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-background/90 text-foreground shadow-md"
            >
              <Share2 className="h-4.5 w-4.5" aria-hidden="true" />
            </button>
          </div>

          <div className="-mt-10 px-5 pb-7">
            <div className="text-center">
              <div className="relative mx-auto h-28 w-28 overflow-hidden rounded-full border-4 border-pv-latte-soft bg-pv-ink shadow-md">
                <img src={logoKopiKarsa} alt="" width={320} height={320} className="h-full w-full object-cover" />
              </div>
              <h1 className="mt-3 inline-flex items-center gap-1.5 font-logo text-3xl font-bold leading-tight">
                <span className="creator-bio-shine">{LINK_BIO_SAMPLE.name}</span>
                <BadgeCheck className="h-6 w-6 text-pv-bronze" aria-hidden="true" />
              </h1>
              <p className="text-sm font-semibold text-primary">{LINK_BIO_SAMPLE.handle}</p>
              <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-muted-foreground">{LINK_BIO_SAMPLE.tagline}</p>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs font-medium">
                {open !== null && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-pv-ink px-3 py-1.5 text-pv-ink-foreground">
                    <span
                      className={`h-2 w-2 rounded-full ${open ? "bg-pv-bronze-soft motion-safe:animate-pulse" : "bg-pv-ink-foreground/50"}`}
                      aria-hidden="true"
                    />
                    {open ? "Buka sekarang" : "Sedang tutup"}
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1.5">
                  <Clock className="h-3.5 w-3.5 text-primary" aria-hidden="true" /> 09.00 – 22.00
                </span>
              </div>
            </div>

            {/* Promo */}
            <section
              className="relative isolate mt-6 flex min-h-44 flex-col justify-center overflow-hidden rounded-3xl bg-pv-ink p-4 text-pv-ink-foreground"
              aria-labelledby="promo-title"
            >
              {/* AI-made loop of a floating coffee bean, set to the right; the poster is its first frame, so it also serves reduced motion. */}
              <video
                ref={coverRef}
                src={beanLoop}
                poster={beanPoster}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                width={960}
                height={540}
                aria-hidden="true"
                tabIndex={-1}
                className="absolute inset-y-0 right-0 -z-20 h-full w-auto max-w-none translate-x-[28%] object-cover"
              />
              <div className="absolute inset-0 -z-10 bg-linear-to-r from-pv-ink via-pv-ink/75 to-transparent" aria-hidden="true" />
              <p className="inline-flex items-center gap-1.5 text-[0.6875rem] font-bold uppercase text-pv-bronze-soft">
                <TicketPercent className="h-4 w-4" aria-hidden="true" /> Promo minggu ini
              </p>
              <h2 id="promo-title" className="mt-1.5 max-w-[62%] font-sans text-lg font-bold leading-snug">
                <span className="creator-wordmark">{PROMO.title}</span>
              </h2>
              <p className="text-xs opacity-80">{PROMO.until}</p>
              <Button variant="ghost"
                type="button"
                onClick={copyCode}
                className="mt-3 inline-flex self-start min-h-11 items-center gap-2 rounded-full border border-dashed border-pv-ink-foreground/60 px-4 text-sm font-bold"
              >
                {PROMO.code} <Copy className="h-4 w-4" aria-hidden="true" />
                <span className="sr-only">, salin kode promo</span>
              </Button>
            </section>

            {/* Main actions */}
            <div className="mt-4 grid gap-2.5">
              <Button variant="ghost"
                type="button"
                onClick={() => say(NOTES.whatsapp)}
                className={`${ROW_BUTTON} bg-primary text-primary-foreground shadow-md`}
              >
                <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span className="min-w-0 flex-1">
                  Pesan lewat WhatsApp
                  <span className="block text-xs font-normal opacity-75">Dibalas cepat di jam buka</span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 opacity-70" aria-hidden="true" />
              </Button>
              {ACTIONS.map((action) => (
                <Button variant="ghost"
                  key={action.label}
                  type="button"
                  onClick={() => say(action.note)}
                  className={`${ROW_BUTTON} border border-border bg-card`}
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-secondary text-primary" aria-hidden="true">
                    <action.icon className="h-4.5 w-4.5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    {action.label}
                    <span className="block truncate text-xs font-normal text-muted-foreground">{action.hint}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 opacity-60" aria-hidden="true" />
                </Button>
              ))}
            </div>

            {/* Menu */}
            <section id="menu" className="mt-8 scroll-mt-4" aria-labelledby="menu-title">
              <div className="flex items-center justify-between gap-3">
                <h2 id="menu-title" className={SECTION_TITLE}>
                  Menu &amp; harga
                </h2>
                <div className="flex gap-1.5" role="group" aria-label="Pilih jenis menu">
                  {MENU_TABS.map((name) => (
                    <Button variant="ghost"
                      key={name}
                      type="button"
                      aria-pressed={tab === name}
                      onClick={() => setTab(name)}
                      className={`h-9 rounded-full px-3 text-xs font-semibold ${
                        tab === name ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground"
                      }`}
                    >
                      {name}
                    </Button>
                  ))}
                </div>
              </div>
              <ul className="mt-3 grid grid-cols-2 gap-3">
                {menu.map((item) => (
                  <li key={item.name} className="overflow-hidden rounded-2xl border border-border bg-card">
                    <div className="relative aspect-square bg-secondary">
                      <img
                        src={item.photo}
                        alt=""
                        width={480}
                        height={480}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                      {item.best && (
                        <span className="absolute left-2 top-2 rounded-full bg-pv-ink px-2 py-0.5 text-[0.6875rem] font-bold text-pv-ink-foreground">
                          Terlaris
                        </span>
                      )}
                    </div>
                    <div className="p-3">
                      <p className="text-sm font-semibold leading-5">
                        <span className="creator-bio-shine">{item.name}</span>
                      </p>
                      <p className="text-xs text-muted-foreground">{item.note}</p>
                      <div className="mt-2 flex items-center justify-between gap-2">
                        <p className="font-display text-2xl leading-none text-primary">{item.price}</p>
                        <Button variant="ghost"
                          type="button"
                          onClick={() => say(NOTES.order)}
                          aria-label={`Pesan ${item.name}`}
                          className="h-9 rounded-full bg-secondary px-3 text-xs font-semibold"
                        >
                          Pesan
                        </Button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            {/* Gallery */}
            <section className="mt-8" aria-labelledby="gallery-title">
              <h2 id="gallery-title" className={SECTION_TITLE}>
                Galeri
              </h2>
              <ul
                className="-mx-5 mt-3 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none]"
                tabIndex={0}
                aria-label="Foto-foto, geser ke samping"
              >
                {GALLERY.map((photo) => (
                  <li
                    key={photo.alt}
                    className={`h-36 shrink-0 snap-start overflow-hidden rounded-2xl bg-secondary ${photo.wide ? "w-56" : "w-36"}`}
                  >
                    <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" className="h-full w-full object-cover" />
                  </li>
                ))}
              </ul>
            </section>

            {/* Reviews */}
            <section className="mt-6" aria-labelledby="reviews-title">
              <h2 id="reviews-title" className={SECTION_TITLE}>
                Kata pelanggan
              </h2>
              <ul className="mt-3 grid gap-2.5">
                {REVIEWS.map((review) => (
                  <li key={review.name} className="rounded-2xl bg-card/80 p-4">
                    <p className="text-sm leading-6">“{review.text}”</p>
                    <p className="mt-1 text-xs font-semibold text-muted-foreground">{review.name}</p>
                  </li>
                ))}
              </ul>
            </section>

            {/* Hours and FAQ */}
            <section className="mt-8" aria-labelledby="info-title">
              <h2 id="info-title" className={SECTION_TITLE}>
                Info &amp; pertanyaan
              </h2>
              <div className="mt-3 divide-y divide-border rounded-2xl border border-border bg-card px-4">
                <details className="group py-1">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold">
                    Jam buka tiap hari
                    <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <dl className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 gap-y-1.5 pb-3 text-sm text-muted-foreground">
                    {SAMPLE_HOURS.map((row) => (
                      <div key={row.day} className="contents">
                        <dt>{row.day}</dt>
                        <dd className="text-foreground">{row.label}</dd>
                      </div>
                    ))}
                  </dl>
                </details>
                {FAQ.map((item) => (
                  <details key={item.q} className="group py-1">
                    <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold">
                      {item.q}
                      <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
                    </summary>
                    <p className="pb-3 text-sm leading-6 text-muted-foreground">{item.a}</p>
                  </details>
                ))}
              </div>
            </section>

            {/* Promo sign-up */}
            <form onSubmit={subscribe} className="mt-8 rounded-3xl bg-card/80 p-4">
              <label htmlFor="promo-wa" className="block text-sm font-semibold">
                Mau dikabari promo berikutnya?
              </label>
              <p className="text-xs text-muted-foreground">Tulis nomor WhatsApp, kabarnya dikirim langsung.</p>
              <div className="mt-3 grid grid-cols-[minmax(0,1fr)_auto] gap-2">
                <input
                  id="promo-wa"
                  type="tel"
                  inputMode="tel"
                  required
                  placeholder="08xx xxxx xxxx"
                  className="h-11 min-w-0 rounded-full border border-border bg-background px-4 text-sm"
                />
                <Button variant="ghost" type="submit" className="h-11 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground">
                  Kirim
                </Button>
              </div>
            </form>

            <div className="mt-7 flex justify-center gap-3">
              <Button variant="ghost"
                type="button"
                onClick={() => say(NOTES.instagram)}
                aria-label="Instagram"
                className="grid h-12 w-12 place-items-center rounded-full bg-secondary text-primary"
              >
                <InstagramIcon className="h-5 w-5" />
              </Button>
              <Button variant="ghost"
                type="button"
                onClick={() => say(NOTES.tiktok)}
                aria-label="TikTok"
                className="grid h-12 w-12 place-items-center rounded-full bg-secondary text-primary"
              >
                <TikTokIcon className="h-5 w-5" />
              </Button>
              <Button variant="ghost"
                type="button"
                onClick={() => say(NOTES.contact)}
                aria-label="Simpan kontak"
                className="grid h-12 w-12 place-items-center rounded-full bg-secondary text-primary"
              >
                <UserPlus className="h-5 w-5" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-5 rounded-3xl bg-pv-ink p-5 text-center text-pv-ink-foreground">
          <p className="text-sm leading-6">Mau link bio selengkap ini untuk usahamu?</p>
          <DigitalPreviewOrder offerId="link-bio" />
        </div>

        <p className="mt-6 text-center text-xs text-foreground">
          Link bio ini dibuat oleh{" "}
          <Link to="/" className="font-semibold underline underline-offset-4">
            Nempo.id Creative Company
          </Link>
        </p>
      </main>

      <p
        role="status"
        className={`fixed inset-x-4 bottom-4 z-50 mx-auto max-w-sm rounded-2xl bg-pv-ink px-4 py-3 text-sm leading-5 text-pv-ink-foreground shadow-2xl ${
          note ? "" : "hidden"
        }`}
      >
        {note}
      </p>
    </div>
  );
}
