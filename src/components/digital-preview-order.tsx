import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { digitalOfferOrderUrl, digitalOfferQuote } from "@/data/home-digital-offers";
import { NEMPO_CONSULT_URL } from "@/lib/contact";

export function DigitalPreviewOrder({ offerId }: { offerId: "link-bio" | "menu-digital" }) {
  return <div className="mt-4 grid gap-2">
    {(["monthly", "annual"] as const).map((period) => {
      const quote = digitalOfferQuote(offerId, period);
      if (!quote || quote.price === null) return null;
      return <Button key={period} asChild variant="secondary" className="h-auto min-h-11 whitespace-normal py-3">
        <a href={digitalOfferOrderUrl(NEMPO_CONSULT_URL, offerId, period)} target="_blank" rel="noopener noreferrer">
          {period === "annual" ? "Paket tahunan" : "Paket bulanan"} · Rp{quote.price.toLocaleString("id-ID")} {quote.billing}<ArrowUpRight />
        </a>
      </Button>;
    })}
  </div>;
}