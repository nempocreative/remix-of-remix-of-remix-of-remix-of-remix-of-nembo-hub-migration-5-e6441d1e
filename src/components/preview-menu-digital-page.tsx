import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import photoBerduaAsset from "@/assets/digital-preview/bukumenu-float-berdua.webp";
const photoBerdua = photoBerduaAsset;
import photoBundlingKeluargaAsset from "@/assets/digital-preview/bukumenu-float-bundling-keluarga.webp";
const photoBundlingKeluarga = photoBundlingKeluargaAsset;
import photoBundlingNongkrongAsset from "@/assets/digital-preview/bukumenu-float-bundling-nongkrong.webp";
const photoBundlingNongkrong = photoBundlingNongkrongAsset;
import photoPromoB1G1Asset from "@/assets/digital-preview/bukumenu-float-promo-b1g1.webp";
const photoPromoB1G1 = photoPromoB1G1Asset;
import photoPromoRamenGyozaAsset from "@/assets/digital-preview/bukumenu-float-promo-ramen-gyoza.webp";
const photoPromoRamenGyoza = photoPromoRamenGyozaAsset;
import photoPromoSalmonAsset from "@/assets/digital-preview/bukumenu-float-promo-salmon.webp";
const photoPromoSalmon = photoPromoSalmonAsset;
import photoBoatAsset from "@/assets/digital-preview/bukumenu-float-boat.webp";
const photoBoat = photoBoatAsset;
import photoCaliforniaAsset from "@/assets/digital-preview/bukumenu-float-california.webp";
const photoCalifornia = photoCaliforniaAsset;
import photoEbiAsset from "@/assets/digital-preview/bukumenu-float-ebi.webp";
const photoEbi = photoEbiAsset;
import photoGyozaAsset from "@/assets/digital-preview/bukumenu-float-gyoza.webp";
const photoGyoza = photoGyozaAsset;
import photoKatsudonAsset from "@/assets/digital-preview/bukumenu-float-katsudon.webp";
const photoKatsudon = photoKatsudonAsset;
import photoLycheeAsset from "@/assets/digital-preview/bukumenu-float-lychee.webp";
const photoLychee = photoLycheeAsset;
import photoMakanSiangAsset from "@/assets/digital-preview/bukumenu-float-makan-siang.webp";
const photoMakanSiang = photoMakanSiangAsset;
import photoMatchaAsset from "@/assets/digital-preview/bukumenu-float-matcha.webp";
const photoMatcha = photoMatchaAsset;
import photoMentaiAsset from "@/assets/digital-preview/bukumenu-float-mentai.webp";
const photoMentai = photoMentaiAsset;
import photoMineralAsset from "@/assets/digital-preview/bukumenu-float-mineral.webp";
const photoMineral = photoMineralAsset;
import photoMisoRamenAsset from "@/assets/digital-preview/bukumenu-float-miso-ramen.webp";
const photoMisoRamen = photoMisoRamenAsset;
import photoNigiriAsset from "@/assets/digital-preview/bukumenu-float-nigiri.webp";
const photoNigiri = photoNigiriAsset;
import photoOchaAsset from "@/assets/digital-preview/bukumenu-float-ocha.webp";
const photoOcha = photoOchaAsset;
import photoRamenAsset from "@/assets/digital-preview/bukumenu-float-ramen.webp";
const photoRamen = photoRamenAsset;
import photoRollAsset from "@/assets/digital-preview/bukumenu-float-roll.webp";
const photoRoll = photoRollAsset;
import photoTunaAsset from "@/assets/digital-preview/bukumenu-float-tuna.webp";
const photoTuna = photoTunaAsset;
import photoYuzuAsset from "@/assets/digital-preview/bukumenu-float-yuzu.webp";
const photoYuzu = photoYuzuAsset;
import logoSushiNamiAsset from "@/assets/digital-preview/bukumenu-logo.webp";
const logoSushiNami = logoSushiNamiAsset;
const MENU_BOOK_SAMPLE = { name: "Sushi Nami" };
import { Button } from "@/components/ui/button";
import { DigitalPreviewOrder } from "@/components/digital-preview-order";
import { NEMPO_CONSULT_URL } from "@/lib/contact";
import { digitalOfferOrderUrl } from "@/data/home-digital-offers";
import { cn } from "@/lib/utils";

/** Made-up sample restaurant, so the menu book example differs from the link-bio sample. */
const SAMPLE_NAME = MENU_BOOK_SAMPLE.name;



/**
 * Made-up sample business: every name and price below is illustration only.
 * Every dish carries its own photo, shot on black so it blends into the page. Chopsticks appear only on sushi photos.
 */
type Dish = { name: string; portion: string; note: string; price: string; photo: string; hot?: true; /** Served on a wide plate: the square photo is cropped to a landscape frame. */ plated?: true; /** Normal price, shown struck through beside the promo or bundle price. */ was?: string };
type MenuPage = { id: string; tab: string; title: string; subtitle: string; dishes: Dish[] };

const MENU_PAGES: MenuPage[] = [
  {
    id: "promo",
    tab: "Promo",
    title: "Menu promo",
    subtitle: "Harga spesial, berlaku minggu ini",
    dishes: [
      { name: "Salmon lovers", portion: "4 nigiri + 6 sashimi", note: "Serba salmon dalam satu piring: nigiri tebal dan sashimi segar, hemat 21 ribu.", price: "69k", was: "90k", photo: photoPromoSalmon, hot: true, plated: true },
      { name: "Beli 1 gratis 1 California roll", portion: "2 × 8 potong", note: "Pesan satu California roll, piring kedua gratis. Berlaku Senin sampai Kamis.", price: "38k", was: "76k", photo: photoPromoB1G1, plated: true },
      { name: "Ramen + gyoza", portion: "1 mangkuk + 5 pcs", note: "Chicken ramen hangat ditemani gyoza ayam garing dengan harga lebih ringan.", price: "59k", was: "76k", photo: photoPromoRamenGyoza, plated: true },
    ],
  },
  {
    id: "sushi",
    tab: "Sushi",
    title: "Sushi favorit",
    subtitle: "Ikan segar, dibuat saat dipesan",
    dishes: [
      { name: "Salmon nigiri", portion: "4 potong", note: "Irisan salmon tebal dan lembut di atas nasi sushi hangat, ditabur wijen.", price: "45k", photo: photoNigiri, hot: true, plated: true },
      { name: "Tuna nigiri", portion: "4 potong", note: "Tuna merah segar yang bersih di lidah, dengan sedikit wasabi di dalamnya.", price: "42k", photo: photoTuna, plated: true },
      { name: "Dragon roll", portion: "8 potong", note: "Isi udang dan timun, diselimuti alpukat, tobiko, dan saus manis gurih.", price: "55k", photo: photoRoll, plated: true },
      { name: "California roll", portion: "8 potong", note: "Crab stick, alpukat, dan timun dengan balutan tobiko yang meletup di mulut.", price: "38k", photo: photoCalifornia, plated: true },
      { name: "Salmon mentai roll", portion: "8 potong", note: "Salmon dengan saus mentai creamy yang dibakar sampai harum.", price: "49k", photo: photoMentai, hot: true, plated: true },
      { name: "Ebi tempura roll", portion: "8 potong", note: "Udang tempura renyah di dalam roll, disiram saus teriyaki dan wijen.", price: "45k", photo: photoEbi, plated: true },
    ],
  },
  {
    id: "ramen",
    tab: "Ramen",
    title: "Ramen hangat",
    subtitle: "Kuah gurih dimasak 12 jam",
    dishes: [
      { name: "Chicken ramen", portion: "1 mangkuk", note: "Kuah kaldu ayam bening yang gurih, chashu ayam, telur ajitama, nori, dan daun bawang.", price: "48k", photo: photoRamen, hot: true },
      { name: "Spicy miso ramen", portion: "1 mangkuk", note: "Kuah miso pedas yang kental dengan ayam cincang, jagung manis, tauge, dan telur.", price: "50k", photo: photoMisoRamen },
      { name: "Chicken katsu don", portion: "1 mangkuk", note: "Nasi hangat dengan katsu ayam renyah, telur lembut, dan bawang bombai manis.", price: "42k", photo: photoKatsudon },
      { name: "Gyoza ayam", portion: "5 pcs", note: "Dipanggang sampai bawahnya garing, isinya juicy, disajikan dengan saus shoyu.", price: "28k", photo: photoGyoza, plated: true },
    ],
  },
  {
    id: "minuman",
    tab: "Minuman",
    title: "Minuman segar",
    subtitle: "Teman makan sushi",
    dishes: [
      { name: "Iced matcha latte", portion: "Dingin", note: "Matcha asli yang dikocok segar, bertemu susu dingin yang lembut.", price: "28k", photo: photoMatcha, hot: true },
      { name: "Ocha", portion: "Free refill", note: "Teh hijau Jepang hangat tanpa gula, bebas isi ulang selama makan.", price: "12k", photo: photoOcha },
      { name: "Yuzu soda", portion: "Dingin", note: "Soda dingin dengan jeruk yuzu yang asam segar dan wangi.", price: "25k", photo: photoYuzu },
      { name: "Lychee tea", portion: "Dingin", note: "Teh dingin manis ringan dengan buah leci utuh di dalamnya.", price: "22k", photo: photoLychee },
      { name: "Air mineral", portion: "Botol", note: "Air mineral dingin dalam botol kaca.", price: "8k", photo: photoMineral },
    ],
  },
  {
    id: "bundling",
    tab: "Bundling",
    title: "Menu bundling",
    subtitle: "Sekali pesan, lebih hemat dimakan bareng",
    dishes: [
      { name: "Sushi boat Nami", portion: "3–4 orang", note: "Campuran nigiri, maki, dan sashimi pilihan dalam satu sajian besar.", price: "185k", was: "220k", photo: photoBoat, hot: true, plated: true },
      { name: "Bundling berdua", portion: "2 orang", note: "Dua roll pilihan ditambah dua ocha hangat, pas untuk makan berdua.", price: "99k", was: "118k", photo: photoBerdua, plated: true },
      { name: "Bundling nongkrong", portion: "2–3 orang", note: "Ebi tempura roll, gyoza ayam, dan dua minuman dingin untuk ngobrol santai.", price: "109k", was: "128k", photo: photoBundlingNongkrong, plated: true },
      { name: "Bundling keluarga", portion: "4 orang", note: "Dua ramen, satu piring sushi campur, gyoza, dan empat ocha untuk sekeluarga.", price: "229k", was: "270k", photo: photoBundlingKeluarga, plated: true },
      { name: "Bundling makan siang", portion: "1 orang", note: "Chicken ramen dan ocha, tersedia setiap hari sampai pukul 15.00.", price: "52k", was: "60k", photo: photoMakanSiang },
    ],
  },
];

export default function MenuBookPage() {
  const bookRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState(0);

  // Keep the highlighted tab visible inside the horizontally scrolling tab bar.
  useEffect(() => {
    const nav = navRef.current;
    const tab = nav?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!nav || !tab) return;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    nav.scrollTo({ left: tab.offsetLeft - (nav.clientWidth - tab.offsetWidth) / 2, behavior: smooth ? "smooth" : "instant" });
  }, [current]);

  // This page sits outside SiteShell, so it resets the scroll position itself when opened from mid-page.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  // The highlighted tab follows whichever page sits under the sticky tab bar while scrolling down.
  useEffect(() => {
    const book = bookRef.current;
    if (!book) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setCurrent(Number((entry.target as HTMLElement).dataset["page"] ?? 0));
        }
      },
      { rootMargin: "-35% 0px -60% 0px" },
    );
    book.querySelectorAll("[data-page]").forEach((page) => observer.observe(page));
    return () => observer.disconnect();
  }, []);

  const goTo = (index: number) => {
    const page = bookRef.current?.querySelector<HTMLElement>(`[data-page="${index}"]`);
    if (!page) return;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: page.getBoundingClientRect().top + window.scrollY - 72, behavior: smooth ? "smooth" : "instant" });
    setCurrent(index);
  };

  return (
    <div className="public-digital-preview public-menu-preview creator-menu-grid flex min-h-dvh flex-col text-pv-menu-paper">
      <a href="#konten-utama" className="creator-skip-link">
        Lompat ke konten utama
      </a>
      <header className="border-b border-pv-menu-paper/10">
        <div className="mx-auto flex w-full max-w-md items-center justify-between gap-3 px-4 py-2.5 text-xs">
          <Link to="/" hash="layanan-nempo" className="inline-flex min-h-9 items-center gap-1.5 font-semibold">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Kembali
          </Link>
          <p className="min-w-0 text-right opacity-80">Menu digital</p>
        </div>
      </header>

      <main id="konten-utama" tabIndex={-1} className="mx-auto w-full max-w-md flex-1 pb-10 pt-6">
        <div className="flex items-center gap-3 px-4">
          <img
            src={logoSushiNami}
            alt={`Logo ${SAMPLE_NAME}`}
            width={320}
            height={320}
            fetchPriority="high"
            className="h-16 w-16 shrink-0 rounded-full border-2 border-pv-menu-red bg-pv-menu-paper object-cover shadow-lg"
          />
          <div className="min-w-0">
            <p className="font-logo text-sm font-semibold opacity-90">Irasshaimase, selamat datang!</p>
            <h1 className="font-logo text-4xl font-extrabold leading-none">{SAMPLE_NAME}</h1>
          </div>
        </div>

        <nav ref={navRef} aria-label="Bab menu" className="sticky top-0 z-20 mt-5 flex gap-2 overflow-x-auto bg-pv-menu-ink/85 px-4 py-2.5 shadow-lg backdrop-blur">
          {MENU_PAGES.map((page, i) => (
            <Button variant="ghost"
              key={page.id}
              type="button"
              onClick={() => goTo(i)}
              aria-current={current === i ? "page" : undefined}
              className={cn(
                "min-h-9 shrink-0 rounded-full border-2 border-pv-menu-paper/40 px-4 font-logo text-sm font-bold transition-colors",
                current === i ? "border-pv-menu-red bg-pv-menu-red text-pv-menu-paper" : "bg-transparent text-pv-menu-paper hover:bg-pv-menu-paper/15",
              )}
            >
              {page.tab}
            </Button>
          ))}
        </nav>

        <div ref={bookRef} className="mt-6 flex flex-col gap-14">
          {MENU_PAGES.map((page, i) => (
            <section key={page.id} data-page={i} aria-labelledby={`bab-${page.id}`} className="relative scroll-mt-20">
              <div className="border-l-4 border-pv-menu-red px-4">
                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-pv-menu-red">
                  {String(i + 1).padStart(2, "0")} / {String(MENU_PAGES.length).padStart(2, "0")}
                </p>
                <h2 id={`bab-${page.id}`} className="mt-1 font-logo text-4xl font-extrabold uppercase leading-[0.95]">
                  <span className="creator-menu-shine">{page.title}</span>
                </h2>
                <p className="mt-2 text-sm opacity-80">{page.subtitle}</p>
              </div>
              <ul className="mt-2 divide-y divide-pv-menu-paper/10 overflow-x-clip">
                {page.dishes.map((dish, j) => {
                  const flip = j % 2 === 1;
                  return (
                    <li key={dish.name} className={cn("flex items-center gap-1 py-2", flip ? "flex-row-reverse pl-4" : "pr-4")}>
                      <img
                        src={dish.photo}
                        alt={`Foto ${dish.name}`}
                        width={480}
                        height={480}
                        loading={i === 0 && j === 0 ? "eager" : "lazy"}
                        decoding="async"
                        style={{ animationDelay: `${(i + j) * -1.5}s` }}
                        className={cn("creator-menu-float shrink-0 mix-blend-lighten", dish.plated ? "aspect-[4/3] w-[52%] object-cover" : "w-[46%]")}
                      />
                      <div className={cn("min-w-0 flex-1", flip && "text-right")}>
                        {dish.hot && (
                          <span className="inline-block rounded-sm bg-pv-menu-red px-1.5 py-0.5 text-[0.6rem] font-bold uppercase tracking-wider">Terlaris</span>
                        )}
                        <h3 className="mt-1 font-logo text-xl font-extrabold uppercase leading-tight">
                          <span className="creator-menu-shine" style={{ animationDelay: `${j * -0.6}s` }}>
                            {dish.name}
                          </span>
                        </h3>
                        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] opacity-75">{dish.portion}</p>
                        <p className="mt-1.5 text-xs leading-5 opacity-80">{dish.note}</p>
                        <p className={cn("mt-1.5 flex items-baseline gap-2", flip && "justify-end")}>
                          {dish.was && (
                            <s className="text-xs opacity-75">
                              <span className="sr-only">Harga normal </span>
                              {dish.was}
                            </s>
                          )}
                          <span className="font-logo text-2xl font-extrabold leading-none text-pv-menu-red">{dish.price}</span>
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
              <p className="mx-4 mt-3 text-[0.7rem] opacity-75">Harga belum termasuk pajak · foto ilustrasi</p>
            </section>
          ))}
        </div>

        <div className="mx-4 mt-8 rounded-[1.75rem] bg-pv-menu-red p-5 shadow-2xl">
          <p className="inline-flex items-center gap-1.5 font-logo text-sm font-bold">
            Menu Digital · Nempo.id
          </p>
          <p className="mt-1 font-logo text-2xl font-extrabold leading-tight">Mau menu digital seperti ini?</p>
          <p className="mt-1 text-sm">Warna, foto, dan menunya mengikuti usahamu.</p>
          <DigitalPreviewOrder offerId="menu-digital" />
        </div>

        <p className="mt-6 px-4 text-center text-xs text-pv-menu-paper">
          Menu digital ini dibuat oleh{" "}
          <Link to="/" className="font-semibold underline underline-offset-4">
            Nempo.id Creative Company
          </Link>
        </p>
      </main>
    </div>
  );
}
