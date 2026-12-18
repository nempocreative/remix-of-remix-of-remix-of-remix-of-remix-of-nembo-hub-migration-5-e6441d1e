/**
 * Sakelar "rusa bercinta": sepasang rusa hiasan di Beranda saling menukar hati.
 *
 * Tombolnya hidup di bilah Nempo Buddy (src/components/layout.tsx), rusanya
 * hidup di src/components/scroll-deer.tsx. Keduanya tidak saling mengimpor,
 * jadi keadaan ini disimpan di sini dan dilanggan lewat subscribeDeerLove.
 * Pilihan pengunjung disimpan di perangkatnya sendiri.
 */
export const DEER_LOVE_STORAGE_KEY = "nempo.rusa-bercinta";

type Listener = (on: boolean) => void;

const listeners = new Set<Listener>();

let current = false;
let loaded = false;

function baca(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(DEER_LOVE_STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function pastikanTerbaca(): void {
  if (!loaded && typeof window !== "undefined") {
    current = baca();
    loaded = true;
  }
}

/** Apakah mode rusa bercinta sedang hidup. */
export function isDeerLove(): boolean {
  pastikanTerbaca();
  return current;
}

/** Nyalakan atau matikan mode rusa bercinta, lalu beri tahu yang melanggan. */
export function setDeerLove(on: boolean): void {
  pastikanTerbaca();
  current = on;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(DEER_LOVE_STORAGE_KEY, on ? "1" : "0");
    } catch {
      /* penyimpanan privat: pilihan tetap hidup sampai halaman ditutup */
    }
  }
  for (const listener of Array.from(listeners)) listener(on);
}

/**
 * Langgani perubahan mode. Pelanggan langsung diberi tahu keadaan sekarang,
 * lalu setiap kali berubah. Kembalikan fungsi untuk berhenti melanggan.
 */
export function subscribeDeerLove(listener: Listener): () => void {
  pastikanTerbaca();
  listeners.add(listener);
  listener(current);
  return () => {
    listeners.delete(listener);
  };
}
