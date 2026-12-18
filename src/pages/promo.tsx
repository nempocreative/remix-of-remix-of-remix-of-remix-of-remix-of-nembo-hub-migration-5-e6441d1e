import { ArrowRight, Clock, Instagram } from "lucide-react";
import { Layout } from "@/components/layout";
import { SEO } from "@/components/seo";
import { Link } from "@/lib/wouter";
import { PROMO_MITRA, type PromoMitra } from "@/data/promo-mitra";

function KartuMitra({ m, utama }: { m: PromoMitra; utama: boolean }) {
  const aktif = m.aktif(new Date());
  return (
    <article className="overflow-hidden rounded-3xl border border-(--ggs-line) bg-(--ggs-paper) text-(--ggs-ink) shadow-sm md:grid md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <div className="relative aspect-video bg-(--ggs-black) md:aspect-auto md:min-h-80">
        <img
          src={m.sampul}
          alt=""
          width={1280}
          height={720}
          {...(utama ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-[80%_center]"
        />
      </div>

      <div className="flex min-w-0 flex-col gap-4 p-5 sm:p-7">
        <div className="min-w-0">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-(--ggs-pink)">{m.jenis}</p>
          <h2 className="mt-1 text-2xl font-black leading-tight tracking-[-0.03em] sm:text-3xl">{m.brand}</h2>
        </div>

        <p className="text-sm leading-6 text-(--ggs-muted)">{m.tentang}</p>

        <ul className="flex flex-wrap gap-1.5" aria-label={`Layanan ${m.brand}`}>
          {m.layanan.map((l) => (
            <li key={l} className="rounded-full border border-(--ggs-line) bg-(--ggs-blush) px-2.5 py-1 text-xs font-semibold">{l}</li>
          ))}
        </ul>

        <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs font-semibold text-(--ggs-muted)">
          {m.instagram.map((ig) => (
            <li key={ig}>
              <a href={`https://instagram.com/${ig}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-(--ggs-pink)">
                <Instagram className="h-3.5 w-3.5" aria-hidden="true" />@{ig}
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-auto rounded-2xl bg-(--ggs-black) p-4 text-(--ggs-paper)">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-(--ggs-pink-soft)">Promo bareng Nempo</p>
          <p className="mt-1 text-lg font-extrabold leading-snug">{m.promo.judul}</p>
          <p className="mt-1 text-sm">
            Kode <span className="font-extrabold tracking-wider text-(--ggs-pink-soft)">{m.promo.kode}</span>
          </p>
          <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-(--ggs-pink-soft)">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {aktif ? `Berlaku sampai ${m.promo.berlakuSampai}` : `Promo sudah berakhir pada ${m.promo.berlakuSampai}`}
          </p>
          <Link
            href={m.href}
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-(--ggs-pink) px-5 py-3 text-sm font-bold text-(--ggs-paper) transition hover:bg-(--ggs-pink-deep) sm:w-auto"
          >
            {aktif ? "Lihat promo" : "Lihat daftar harga"} {m.brand}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function PromoPage() {
  return (
    <Layout>
      <SEO
        title="Promo Mitra — Nempo.id"
        description="Brand yang sedang bekerja sama promo dengan Nempo.id. Kenali brandnya, lalu pilih promo yang mau dipakai."
        keywords="promo Nempo, promo mitra Nempo, promo Garut"
        path="/promo"
      />
      <main className="bg-background">
        <div className="mx-auto max-w-5xl px-4 pb-16 pt-8 sm:px-6 sm:pt-12">
          <header className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Promo mitra</p>
            <h1 className="mt-2 text-3xl font-black leading-tight tracking-[-0.04em] text-foreground sm:text-4xl">Pilih brand yang lagi promo bareng Nempo</h1>
            <p className="mt-3 text-sm leading-6 text-muted-foreground sm:text-base">
              Ini brand yang bekerja sama promo dengan kami. Kenalan dulu dengan brandnya, lalu buka promonya.
            </p>
          </header>

          <div className="mt-8 grid gap-6">
            {PROMO_MITRA.map((m, i) => <KartuMitra key={m.id} m={m} utama={i === 0} />)}
          </div>
        </div>
      </main>
    </Layout>
  );
}
