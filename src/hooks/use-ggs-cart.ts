import { useSyncExternalStore } from "react";

/**
 * Pesanan yang sedang disusun dan riwayat pesanan yang sudah dikirim. Keduanya
 * hanya hidup di browser pengunjung (localStorage) supaya tetap ada saat situs
 * dibuka lagi; tidak ada yang dikirim atau disimpan di server.
 */
export type GgsRiwayat = {
  id: string;
  waktu: string;
  studio: string;
  nama: string;
  tanggal: string;
  jam: string;
  total?: string;
  items: { nama: string; kelompok: string; harga: string }[];
};

const BATAS_RIWAYAT = 30;
const teks = (x: unknown): x is string => typeof x === "string";
const riwayatSah = (x: unknown): x is GgsRiwayat => {
  if (typeof x !== "object" || x === null) return false;
  const r = x as Record<string, unknown>;
  return [r["id"], r["waktu"], r["studio"], r["nama"], r["tanggal"], r["jam"]].every(teks) && Array.isArray(r["items"]);
};

function buatSimpanan<T>(kunci: string, sah: (x: unknown) => x is T) {
  const kosong: T[] = [];
  let cache: T[] | null = null;
  const listeners = new Set<() => void>();
  const baca = (): T[] => {
    if (cache) return cache;
    try {
      const nilai: unknown = JSON.parse(localStorage.getItem(kunci) ?? "[]");
      cache = Array.isArray(nilai) ? nilai.filter(sah) : kosong;
    } catch {
      cache = kosong;
    }
    return cache;
  };
  const tulis = (next: T[]) => {
    cache = next;
    try {
      localStorage.setItem(kunci, JSON.stringify(next));
    } catch {
      // Penyimpanan browser diblokir: data tetap ada selama halaman tidak dimuat ulang.
    }
    listeners.forEach((l) => l());
  };
  const subscribe = (l: () => void) => {
    listeners.add(l);
    return () => { listeners.delete(l); };
  };
  return { baca, tulis, pakai: () => useSyncExternalStore(subscribe, baca, () => kosong) };
}

const pesanan = buatSimpanan("nempo-pesanan-ggs", teks);
const riwayat = buatSimpanan("nempo-riwayat-ggs", riwayatSah);

export function tambahPesananGgs(kunci: string) {
  const now = pesanan.baca();
  if (!now.includes(kunci)) pesanan.tulis([...now, kunci]);
}

export function hapusPesananGgs(kunci: string[]) {
  pesanan.tulis(pesanan.baca().filter((k) => !kunci.includes(k)));
}

export const usePesananGgs = pesanan.pakai;

/** Riwayat terbaru di depan, dibatasi supaya penyimpanan browser tidak penuh. */
export function catatRiwayatGgs(r: GgsRiwayat) {
  riwayat.tulis([r, ...riwayat.baca()].slice(0, BATAS_RIWAYAT));
}

/** Tanpa argumen menghapus seluruh riwayat. */
export function hapusRiwayatGgs(id?: string) {
  riwayat.tulis(id ? riwayat.baca().filter((r) => r.id !== id) : []);
}

export const useRiwayatGgs = riwayat.pakai;
