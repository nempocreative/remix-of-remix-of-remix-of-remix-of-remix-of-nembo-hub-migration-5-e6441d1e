import { describe, expect, it } from "vitest";
import { HOME_DIGITAL_OFFERS, digitalOfferOrderUrl, digitalOfferQuote } from "./home-digital-offers";

describe("homepage digital offer pricing", () => {
  it("keeps Link Bio at Rp49.000 per month", () => {
    expect(HOME_DIGITAL_OFFERS.find((offer) => offer.id === "link-bio")).toMatchObject({ price: 49_000, billing: "per bulan" });
  });
  it("keeps Menu Digital at Rp59.000 per month", () => {
    expect(HOME_DIGITAL_OFFERS.find((offer) => offer.id === "menu-digital")).toMatchObject({ price: 59_000, billing: "per bulan" });
  });
  it("quotes Link Bio at Rp490.000 annually, saving Rp98.000", () => {
    expect(digitalOfferQuote("link-bio", "annual")).toEqual({ price: 490_000, billing: "per tahun", saving: 98_000 });
    expect(new URL(digitalOfferOrderUrl("https://wa.me/628123456789", "link-bio", "annual")).searchParams.get("text")).toBe("Halo Nempo, saya tertarik Link Bio. Harga Rp490.000 per tahun.");
  });
  it("quotes Menu Digital at Rp590.000 annually, saving Rp118.000", () => {
    expect(digitalOfferQuote("menu-digital", "annual")).toEqual({ price: 590_000, billing: "per tahun", saving: 118_000 });
    expect(new URL(digitalOfferOrderUrl("https://wa.me/628123456789", "menu-digital", "annual")).searchParams.get("text")).toBe("Halo Nempo, saya tertarik Menu Digital. Harga Rp590.000 per tahun.");
  });
  it("keeps Menu PDF one-time when annual billing is selected", () => {
    expect(digitalOfferQuote("menu-pdf", "annual")).toEqual({ price: 250_000, billing: "sekali buat · 3 lembar", saving: 0 });
  });
  it("sells Menu PDF at Rp250.000 for 3 sheets, Rp100.000 per extra sheet", () => {
    expect(HOME_DIGITAL_OFFERS.find((offer) => offer.id === "menu-pdf")).toMatchObject({ price: 250_000, sheets: 3, extraSheetPrice: 100_000, billing: "sekali buat · 3 lembar" });
    const url = new URL(digitalOfferOrderUrl("https://wa.me/628123456789", "menu-pdf"));
    expect(url.searchParams.get("text")).toBe("Halo Nempo, saya tertarik Menu PDF. Harga Rp250.000 sekali buat · 3 lembar.");
  });
});