/** Browser-safe list of client websites shown on /client-access. No access codes live here. */
export type KlienNempo = {
  slug: string;
  nama: string;
  bidang: string;
  ringkas: string;
  lokasi: string;
  sampul: string;
  tautan: string;
  pakaiKataSandi: boolean;
  sorotan: string[];
  /** Set true to keep a client out of the /client-access list without deleting its data. */
  sembunyi?: boolean;
};

export const KLIEN_NEMPO: KlienNempo[] = [];

/** Clients shown on /client-access: everything not hidden. */
export const KLIEN_TAMPIL = KLIEN_NEMPO.filter((k) => !k.sembunyi);
