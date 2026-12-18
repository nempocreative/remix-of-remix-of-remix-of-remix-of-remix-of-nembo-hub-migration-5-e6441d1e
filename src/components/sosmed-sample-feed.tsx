import { useState } from "react";
import { ChevronLeft, ChevronRight, CookingPot, CupSoda, Droplets, Flame, FlaskConical, Home, KeyRound, MapPin, MessageCircleHeart, Ruler, Soup, Sparkles, Tag, UserPlus, Utensils, type LucideIcon } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { SOSMED_FOOD_SAMPLE, type SosmedSamplePost } from "@/data/sosmed-food-sample";
import { SOSMED_SKINCARE_SAMPLE } from "@/data/sosmed-skincare-sample";
import { SOSMED_PERUMAHAN_SAMPLE } from "@/data/sosmed-perumahan-sample";

interface SampleFeedProps {
  id: string;
  /** Kelas tema di styles.css yang mengisi variabel --sample-*. */
  themeClass: string;
  category: string;
  heading: string;
  logoIcon: LucideIcon;
  logoLines: [string, string?];
  highlights: { icon: LucideIcon; label: string }[];
  sample: {
    handle: string;
    brand: string;
    tagline: string;
    stats: { value: string; label: string }[];
    posts: SosmedSamplePost[];
  };
}

const SAMPLES: SampleFeedProps[] = [
  {
    id: "food",
    themeClass: "sosmed-food-sample",
    category: "Food",
    heading: "Feed kuliner yang bikin lapar",
    logoIcon: Flame,
    logoLines: ["Warung", "Lada"],
    highlights: [
      { icon: Soup, label: "Menu" },
      { icon: CookingPot, label: "Pedas" },
      { icon: CupSoda, label: "Minuman" },
      { icon: Utensils, label: "Promo" },
    ],
    sample: SOSMED_FOOD_SAMPLE,
  },
  {
    id: "skincare",
    themeClass: "sosmed-skincare-sample",
    category: "Skin Care",
    heading: "Feed skin care yang bersih dan menenangkan",
    logoIcon: Droplets,
    logoLines: ["EMBUN"],
    highlights: [
      { icon: Sparkles, label: "Produk" },
      { icon: FlaskConical, label: "Kandungan" },
      { icon: MessageCircleHeart, label: "Ulasan" },
      { icon: Tag, label: "Promo" },
    ],
    sample: SOSMED_SKINCARE_SAMPLE,
  },
  {
    id: "perumahan",
    themeClass: "sosmed-perumahan-sample",
    category: "Perumahan",
    heading: "Feed perumahan yang elegan dan meyakinkan",
    logoIcon: Home,
    logoLines: ["SAWALA"],
    highlights: [
      { icon: Home, label: "Tipe Unit" },
      { icon: MapPin, label: "Lokasi" },
      { icon: Ruler, label: "Denah" },
      { icon: KeyRound, label: "Promo" },
    ],
    sample: SOSMED_PERUMAHAN_SAMPLE,
  },
];

/** Contoh feed per kategori dalam satu bagian bertab, supaya halaman tidak memanjang. */
export function SosmedSampleShowcase() {
  const [activeId, setActiveId] = useState(SAMPLES[0]?.id ?? "");
  const active = SAMPLES.find((s) => s.id === activeId) ?? SAMPLES[0];
  if (!active) return null;

  const move = (step: number) => {
    const i = SAMPLES.findIndex((s) => s.id === active.id);
    const next = SAMPLES[(i + step + SAMPLES.length) % SAMPLES.length];
    if (!next) return;
    setActiveId(next.id);
    document.getElementById(`tab-desain-${next.id}`)?.focus();
  };

  return (
    <section id="galeri-desain" className="scroll-mt-24 px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-xl">
        <div className="text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-cake">Desain feed</p>
          <h2 className="mx-auto mt-1 flex min-h-[3.5rem] max-w-sm items-center justify-center text-balance text-[22px] font-extrabold leading-tight text-cake-deep">{active.heading}</h2>
          <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-muted-foreground">
            Pilih kategori, lalu sentuh desain untuk memperbesar.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Kategori desain"
          className="mx-auto mt-4 grid w-full max-w-sm gap-1 rounded-full border border-border bg-card p-1 shadow-sm"
          style={{ gridTemplateColumns: `repeat(${SAMPLES.length}, minmax(0, 1fr))` }}
        >
          {SAMPLES.map((s) => {
            const selected = s.id === active.id;
            return (
              <button
                key={s.id}
                id={`tab-desain-${s.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="panel-galeri-desain"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveId(s.id)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowRight") { e.preventDefault(); move(1); }
                  if (e.key === "ArrowLeft") { e.preventDefault(); move(-1); }
                }}
                className={`truncate rounded-full px-3 py-2 text-xs font-bold outline-hidden transition-colors focus-visible:ring-3 focus-visible:ring-cake/50 ${selected ? "bg-cake-deep text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-cake-deep"}`}
              >
                {s.category}
              </button>
            );
          })}
        </div>

        <div id="panel-galeri-desain" role="tabpanel" aria-labelledby={`tab-desain-${active.id}`} className="mt-4">
          <SosmedSampleFeed key={active.id} {...active} />
        </div>
      </div>
    </section>
  );
}

function SosmedSampleFeed({ themeClass, logoIcon: LogoIcon, logoLines, highlights, sample }: SampleFeedProps) {
  const [index, setIndex] = useState<number | null>(null);
  const { posts, handle, brand, tagline, stats } = sample;
  const total = posts.length;
  const current = index === null ? undefined : posts[index];

  return (
    <>
      <div className={`${themeClass} sosmed-sample relative isolate overflow-hidden rounded-3xl p-4 shadow-xl sm:p-7`}>
        <div className="pointer-events-none absolute -right-20 -top-24 -z-10 h-64 w-64 rounded-full bg-sample-glow blur-3xl" />
        <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 sm:gap-6">
          <div className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-full bg-sample-accent text-sample-on-accent shadow-lg ring-2 ring-sample-on-accent/40 sm:h-24 sm:w-24">
            <LogoIcon className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true" />
            <span className="mt-0.5 text-center text-[10px] font-extrabold leading-[1.05] sm:text-[11px]">{logoLines[0]}{logoLines[1] ? <><br />{logoLines[1]}</> : null}</span>
          </div>
          <div className="min-w-0 text-sample-ink">
            <p className="truncate text-lg font-extrabold sm:text-xl">{handle}</p>
            <p className="mt-0.5 truncate text-xs opacity-85 sm:text-sm">{tagline}</p>
            <dl className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs sm:text-sm">
              {stats.map((s) => (
                <div key={s.label} className="flex gap-1">
                  <dt className="order-2 opacity-85">{s.label}</dt>
                  <dd className="font-extrabold">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] gap-2 text-sample-ink" aria-hidden="true">
          <span className="rounded-lg bg-sample-chip py-1.5 text-center text-xs font-semibold backdrop-blur">Following</span>
          <span className="rounded-lg bg-sample-chip py-1.5 text-center text-xs font-semibold backdrop-blur">Message</span>
          <span className="flex items-center rounded-lg bg-sample-chip px-3 backdrop-blur"><UserPlus className="h-4 w-4" /></span>
        </div>

        <div className="mt-4 grid grid-cols-4 gap-2 sm:gap-4" aria-hidden="true">
          {highlights.map((h) => (
            <div key={h.label} className="flex flex-col items-center gap-1">
              <span className="flex aspect-square w-full max-w-[72px] items-center justify-center rounded-full bg-sample-accent text-sample-on-accent shadow-md ring-2 ring-sample-on-accent/40">
                <h.icon className="h-6 w-6 sm:h-7 sm:w-7" />
              </span>
              <span className="text-[10px] font-semibold text-sample-ink/90">{h.label}</span>
            </div>
          ))}
        </div>

        <ul className="mt-4 grid grid-cols-3 gap-1 sm:gap-1.5">
          {posts.map((post, i) => (
            <li key={post.id}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Perbesar desain ${post.title}`}
                className="block w-full overflow-hidden rounded-[3px] outline-hidden transition-opacity hover:opacity-90 focus-visible:ring-3 focus-visible:ring-sample-on-accent"
              >
                <img src={post.image} alt={`Desain feed ${post.title} untuk ${brand}`} width={864} height={1080} loading="lazy" decoding="async" className="aspect-[4/5] w-full object-cover" />
              </button>
            </li>
          ))}
        </ul>

        <p className="mt-4 text-center text-[11px] text-sample-ink/80">Desain &amp; foto oleh Nempo</p>
      </div>

      <Dialog open={current !== undefined} onOpenChange={(isOpen) => { if (!isOpen) setIndex(null); }}>
        <DialogContent className="flex max-h-[92dvh] w-[calc(100%-1.5rem)] max-w-md flex-col gap-3 overflow-hidden rounded-2xl p-3 sm:p-4">
          <div className="pr-8">
            <DialogTitle className="text-base text-foreground">{current?.title}</DialogTitle>
            <DialogDescription className="text-xs">@{handle} · {index === null ? 0 : index + 1} / {total}</DialogDescription>
          </div>
          {current && index !== null && (
            <>
              <img src={current.image} alt={`Desain feed ${current.title}`} width={864} height={1080} className="mx-auto min-h-0 w-auto max-w-full flex-1 rounded-lg object-contain" />
              <div className="flex shrink-0 justify-between gap-2">
                <button type="button" onClick={() => setIndex((index + total - 1) % total)} className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold text-foreground hover:bg-muted">
                  <ChevronLeft className="h-4 w-4" /> Sebelumnya
                </button>
                <button type="button" onClick={() => setIndex((index + 1) % total)} className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold text-foreground hover:bg-muted">
                  Berikutnya <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
