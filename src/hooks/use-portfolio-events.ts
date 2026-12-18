import { eventPortfolioItems, type EventPortfolioItem } from "@/data/event-portfolio";

/** Acara Nempo dari daftar yang tertanam di situs; tidak ada yang dibaca dari database. */
export function usePortfolioEvents(): { items: EventPortfolioItem[]; isLoading: boolean } {
  return { items: eventPortfolioItems, isLoading: false };
}
