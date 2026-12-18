import { Check, Eye, MessageCircle, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DeerMascot } from "@/components/deer-mascot";
import { Link } from "@tanstack/react-router";
import { NEMPO_CONSULT_URL } from "@/lib/contact";
import { HOME_DIGITAL_OFFERS, digitalOfferOrderUrl, digitalOfferQuote, type DigitalBilling } from "@/data/home-digital-offers";
import { useEffect, useRef, useState } from "react";
import cardLinkBio from "@/assets/digital-preview/preview-card-link-bio.webp";
import cardMenuDigital from "@/assets/digital-preview/preview-card-menu-digital.webp";
import cardMenuPdf from "@/assets/digital-preview/preview-card-menu-pdf.webp";

// A phone-width screenshot of each example page, shown as the card picture.
const OFFER_CARD_SHOTS = {
  "link-bio": cardLinkBio,
  "menu-digital": cardMenuDigital,
  "menu-pdf": cardMenuPdf,
} as const;

export function NempoServicesSection() {
  const [period, setPeriod] = useState<DigitalBilling>("monthly");
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);
  const [scrollable, setScrollable] = useState(false);
  const [pages, setPages] = useState(1);

  const slideLeft = (index: number) => {
    const track = trackRef.current;
    const first = track?.children[0] as HTMLElement | undefined;
    const slide = track?.children[index] as HTMLElement | undefined;
    return first && slide ? slide.offsetLeft - first.offsetLeft : 0;
  };
  const perViewRef = useRef(1);
  const goTo = (page: number) => trackRef.current?.scrollTo({ left: slideLeft(page * perViewRef.current), behavior: "smooth" });

  // Decided after mount: the server cannot read the visitor's motion setting.
  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    // A fresh page always starts with Link Bio, not a restored horizontal position.
    track.scrollTo({ left: 0, behavior: "instant" });
    setActive(0);
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      setVisible(entry?.isIntersecting === true);
    }, { threshold: 0.5 });
    visibilityObserver.observe(track);
    const measure = () => {
      const max = track.scrollWidth - track.clientWidth;
      setScrollable(max > 4);
      // Each slide holds as many whole cards as fit, so the row never rests on a half card.
      const card = track.children[0] as HTMLElement | undefined;
      const perView = card ? Math.max(1, Math.round(track.clientWidth / card.offsetWidth)) : 1;
      const count = Math.max(1, Math.ceil(HOME_DIGITAL_OFFERS.length / perView));
      perViewRef.current = perView;
      let nearest = 0;
      for (let i = 1; i < count; i++) {
        if (Math.abs(slideLeft(i * perView) - track.scrollLeft) < Math.abs(slideLeft(nearest * perView) - track.scrollLeft)) nearest = i;
      }
      setPages(count);
      setActive(nearest);
    };
    measure();
    track.addEventListener("scroll", measure, { passive: true });
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    return () => { track.removeEventListener("scroll", measure); observer.disconnect(); visibilityObserver.disconnect(); };
  }, []);

  useEffect(() => {
    if (!playing || !scrollable || !visible) return;
    const id = window.setInterval(() => {
      goTo(active + 1 >= pages ? 0 : active + 1);
    }, 5000);
    return () => window.clearInterval(id);
  }, [playing, scrollable, visible, active, pages]);
  return (
    <section id="layanan-nempo" data-no-deer aria-labelledby="layanan-nempo-title" className="home-section-service-directory border-y border-border py-5 sm:py-7">
      <div className="mb-3 flex items-center gap-3">
        <span className="relative grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground"><DeerMascot pose="intip" className="pointer-events-none absolute -top-3 left-1/2 h-6 w-8 -translate-x-1/2" /><Rocket aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} /></span>
        <div className="min-w-0 flex-1">
          <h2 id="layanan-nempo-title" className="text-base font-extrabold leading-tight text-foreground">Paket Digital Usahamu</h2>
          <p className="mt-1 text-xs font-semibold leading-relaxed text-muted-foreground">Link Bio, Menu Digital & Menu PDF · siap membawa usahamu lebih dekat ke pelanggan.</p>
        </div>
      </div>

      <div className="mb-3 flex flex-wrap items-center gap-3">
        <div className="inline-flex gap-1 rounded-lg border border-border p-1" role="group" aria-label="Periode paket digital">
          <Button size="sm" variant={period === "monthly" ? "default" : "ghost"} aria-pressed={period === "monthly"} onClick={() => setPeriod("monthly")}>Bulanan</Button>
          <Button size="sm" variant={period === "annual" ? "default" : "ghost"} aria-pressed={period === "annual"} onClick={() => setPeriod("annual")}>Tahunan</Button>
        </div>
        <p className="text-xs font-semibold text-primary">Tahunan hemat 2 bulan · Menu PDF sekali buat</p>
      </div>
      <div
        ref={trackRef}
        role="group"
        aria-label="Pilihan paket digital"
        className="-mx-1 flex snap-x snap-mandatory scroll-px-1 items-stretch gap-4 overflow-x-auto overscroll-x-contain p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {HOME_DIGITAL_OFFERS.map((offer, index) => {
          const quote = digitalOfferQuote(offer.id, period);
          if (!quote) return null;
          return (
            <article key={offer.id} data-offer={offer.id} className={`nempo-offer-frame flex min-w-0 shrink-0 basis-full flex-col rounded-lg bg-card p-3 text-card-foreground sm:basis-[calc((100%-1rem)/2)] sm:p-4 lg:basis-[calc((100%-2rem)/3)] ${index % 2 === 0 ? "snap-start" : "max-sm:snap-start"}`}>
              <span aria-hidden="true" className="nempo-offer-ring" />
              <h3 className="text-xl font-extrabold leading-tight text-foreground"><Link to={offer.preview} className="transition-colors hover:text-primary">{offer.title}</Link></h3>
              <p className="mt-1 min-h-4 text-xs font-semibold text-primary">{offer.label}</p>
              <div className="my-3 grid grid-cols-[96px_minmax(0,1fr)] items-center gap-3 sm:grid-cols-[104px_minmax(0,1fr)] sm:gap-4">
                <Link to={offer.preview} aria-label={`Lihat preview ${offer.title}`} className="block rounded-[16px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                  <span className="relative block rounded-[16px] border border-foreground/75 bg-foreground p-[3px] shadow-sm">
                    <span className="block aspect-[9/16] overflow-hidden rounded-[13px]">
                      <img src={OFFER_CARD_SHOTS[offer.id]} alt={`Tampilan ${offer.title} di HP`} loading="lazy" decoding="async" className="h-full w-full object-cover object-top" />
                    </span>
                    <span aria-hidden="true" className="absolute left-1/2 top-[7px] h-[3px] w-6 -translate-x-1/2 rounded-full bg-background/75" />
                    <span aria-hidden="true" className="absolute bottom-[4px] left-1/2 h-[2px] w-7 -translate-x-1/2 rounded-full bg-background/55" />
                  </span>
                </Link>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-muted-foreground">{offer.id === "menu-pdf" ? "Paket 3 lembar" : "Paket usaha"}</p>
                  <p className="mt-1 break-words text-2xl font-extrabold leading-tight text-primary">{quote.price === null ? "Konsultasi harga" : `Rp${quote.price.toLocaleString("id-ID")}`}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{quote.billing}</p>
                  <p className="mt-2 border-t border-border pt-2 text-xs font-semibold leading-relaxed text-foreground">{quote.saving > 0 ? `Hemat Rp${quote.saving.toLocaleString("id-ID")} setahun` : "annualPrice" in offer ? `Atau Rp${offer.annualPrice.toLocaleString("id-ID")}/tahun` : `Tambah lembar Rp${offer.extraSheetPrice.toLocaleString("id-ID")}/lembar`}</p>
                </div>
              </div>
              <ul className="mb-3 flex-1 space-y-1 border-t border-border pt-3">
                {offer.items.slice(0, 3).map((item) => <li key={item} className="flex items-start gap-2 text-xs leading-relaxed"><Check aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" /><span>{item}</span></li>)}
              </ul>
              <div className="grid grid-cols-2 gap-2">
                <Button asChild className="min-h-10 w-full px-2"><a aria-label={`Pesan ${offer.title}`} href={digitalOfferOrderUrl(NEMPO_CONSULT_URL, offer.id, period)} target="_blank" rel="noopener noreferrer"><MessageCircle aria-hidden="true" />Pesan</a></Button>
                <Button asChild variant="outline" className="min-h-10 w-full px-2 text-primary"><Link to={offer.preview} aria-label={`Buka preview ${offer.title}`}><Eye aria-hidden="true" />Preview</Link></Button>
              </div>
            </article>
          );
        })}
        {/* On two-card slides, fills the last slide so the third card can stand at the left edge. */}
        {HOME_DIGITAL_OFFERS.length % 2 === 1 && <div aria-hidden="true" className="hidden shrink-0 basis-[calc((100%-1rem)/2)] sm:block lg:hidden" />}
      </div>
      {scrollable && (
        <div className="mt-3 flex items-center justify-center gap-3">
          <div className="flex items-center gap-1">
            {Array.from({ length: pages }, (_, index) => (
              <Button key={index} type="button" variant="ghost" size="icon" aria-label={`Tampilkan paket bagian ${index + 1}`} aria-current={active === index ? "true" : undefined} onClick={() => goTo(index)} className="h-8 w-8">
                <span className={`block h-2 rounded-full transition-all ${active === index ? "w-6 bg-primary" : "w-2 bg-border"}`} />
              </Button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
