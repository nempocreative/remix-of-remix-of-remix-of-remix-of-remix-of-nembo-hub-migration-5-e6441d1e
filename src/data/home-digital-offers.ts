import { WEB_PROJECTS } from "@/data/web-development";

export const HOME_DIGITAL_OFFERS = [
  {
    id: "link-bio", title: "Link Bio", label: "Satu link, semua tujuan",
    description: "Profil usaha, menu berfoto, promo, dan informasi pelanggan dalam satu halaman seperti Kopi Karsa.",
    price: WEB_PROJECTS.find((project) => project.id === "link-bio")?.price ?? null,
    annualPrice: 490_000,
    billing: "per bulan", preview: "/preview/link-bio", items: ["Logo, profil & tautan usaha", "Menu berfoto & harga", "Promo & galeri foto", "Ulasan, jam buka & FAQ"],
  },
  {
    id: "menu-digital", title: "Menu Digital", label: "Menu usahamu, dalam satu situs",
    description: "Situs menu berfoto dengan pilihan kategori, promo, dan paket menu seperti Sushi Nami.",
    price: 59_000, annualPrice: 590_000, billing: "per bulan", preview: "/preview/menu-digital", items: ["Logo & nama usaha", "Kategori menu & navigasi", "Foto, deskripsi & harga", "Promo & paket bundling"],
  },
  {
    id: "menu-pdf", title: "Menu PDF", label: "Menu rapi, siap dibagikan",
    description: "Menu berdesain dengan sampul, daftar makanan, dan minuman seperti Dapur Ambu.",
    price: 250_000, sheets: 3, extraSheetPrice: 100_000, billing: "sekali buat · 3 lembar", preview: "/preview/menu-pdf", items: ["Sampul & identitas usaha", "Menu makanan & minuman", "Paket 3 lembar · siap cetak", "File PDF untuk diunduh"],
  },
] as const;

export type DigitalBilling = "monthly" | "annual";

export function digitalOfferQuote(offerId: string, period: DigitalBilling = "monthly") {
  const offer = HOME_DIGITAL_OFFERS.find((item) => item.id === offerId);
  if (!offer) return null;
  if (period === "annual" && "annualPrice" in offer) {
    return { price: offer.annualPrice, billing: "per tahun", saving: (offer.price ?? 0) * 12 - offer.annualPrice };
  }
  return { price: offer.price, billing: offer.billing, saving: 0 };
}

export function digitalOfferOrderUrl(base: string, offerId: string, period: DigitalBilling = "monthly") {
  const offer = HOME_DIGITAL_OFFERS.find((item) => item.id === offerId);
  if (!offer) return base;
  const url = new URL(base);
  const quote = digitalOfferQuote(offerId, period);
  if (!quote) return base;
  const price = quote.price === null ? "Saya ingin konsultasi harga dan kebutuhannya." : `Harga Rp${quote.price.toLocaleString("id-ID")} ${quote.billing}.`;
  url.searchParams.set("text", `Halo Nempo, saya tertarik ${offer.title}. ${price}`);
  return url.toString();
}