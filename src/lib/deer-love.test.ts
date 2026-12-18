import { afterEach, describe, expect, it, vi } from "vitest";
import { DEER_LOVE_STORAGE_KEY, isDeerLove, setDeerLove, subscribeDeerLove } from "@/lib/deer-love";

describe("mode rusa bercinta", () => {
  afterEach(() => {
    localStorage.clear();
    setDeerLove(false);
  });

  it("mati secara bawaan", () => {
    expect(isDeerLove()).toBe(false);
  });

  it("menyala saat diaktifkan dan tersimpan di perangkat", () => {
    setDeerLove(true);
    expect(isDeerLove()).toBe(true);
    expect(localStorage.getItem(DEER_LOVE_STORAGE_KEY)).toBe("1");
  });

  it("mati lagi saat dimatikan", () => {
    setDeerLove(true);
    setDeerLove(false);
    expect(isDeerLove()).toBe(false);
    expect(localStorage.getItem(DEER_LOVE_STORAGE_KEY)).toBe("0");
  });

  it("memberi tahu pelanggan, lalu berhenti saat ia keluar", () => {
    const dengar = vi.fn();
    const berhenti = subscribeDeerLove(dengar);
    expect(dengar).toHaveBeenCalledWith(false);
    setDeerLove(true);
    expect(dengar).toHaveBeenLastCalledWith(true);
    berhenti();
    setDeerLove(false);
    expect(dengar).toHaveBeenCalledTimes(2);
  });
});
