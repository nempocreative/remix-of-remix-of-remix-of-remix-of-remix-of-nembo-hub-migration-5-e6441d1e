import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NEMPO_CONSULT_URL } from "@/lib/contact";
import { digitalOfferOrderUrl } from "@/data/home-digital-offers";
import page1 from "@/assets/digital-preview/menu-pdf-page-1.webp";
import page2 from "@/assets/digital-preview/menu-pdf-page-2.webp";
import page3 from "@/assets/digital-preview/menu-pdf-page-3.webp";
import page4 from "@/assets/digital-preview/menu-pdf-page-4.webp";

const pages = [
  { image: page1, title: "Dapur Ambu · Masakan Sunda" },
  { image: page2, title: "Sangu & Lauk" },
  { image: page3, title: "Sayur & Sambel" },
  { image: page4, title: "Jajanan & Inuman" },
];



export default function MenuPdfPreview() {
  return (
    <div className="public-digital-preview min-h-dvh bg-pv-ink text-pv-ink-foreground">
      <header className="border-b border-pv-ink-foreground/15">
        <div className="mx-auto flex max-w-md items-center justify-between gap-3 px-4 py-2">
          <Button asChild variant="ghost" size="sm"><Link to="/" hash="layanan-nempo"><ArrowLeft />Kembali</Link></Button>
          <p className="text-xs text-pv-bronze-soft">Preview Menu PDF · 4 halaman</p>
        </div>
      </header>
      <main className="mx-auto max-w-md px-4 py-4">
        <div className="mb-3 text-center"><h1 className="text-2xl font-bold">Dapur Ambu</h1><p className="mt-1 text-xs opacity-75">Masakan Sunda · Desain menu</p></div>
        <ol className="space-y-4" aria-label="Halaman menu">
          {pages.map((item, index) => (
            <li key={item.title}>
              <figure>
                <img src={item.image} draggable={false} onContextMenu={(event) => event.preventDefault()} alt={`Halaman ${index + 1}: ${item.title}`} width={962} height={1360} loading={index === 0 ? "eager" : "lazy"} fetchPriority={index === 0 ? "high" : "auto"} decoding="async" className="h-auto w-full shadow-lg" />
                <figcaption className="mt-2 text-center text-xs text-pv-bronze-soft">{index + 1} / {pages.length} · {item.title}</figcaption>
              </figure>
            </li>
          ))}
        </ol>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button asChild variant="secondary"><a href={digitalOfferOrderUrl(NEMPO_CONSULT_URL, "menu-pdf")} target="_blank" rel="noopener noreferrer">Pesan Menu PDF<ArrowUpRight /></a></Button>
        </div>
      </main>
    </div>
  );
}