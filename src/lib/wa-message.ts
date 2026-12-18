/**
 * Susunan baku pesan WhatsApp dari formulir situs: judul tebal, salam,
 * lalu tiap bagian berjudul tebal dan dipisah satu baris kosong, ditutup penutup.
 * Baris kosong/falsy dan bagian tanpa isi dilewati.
 */
export type BagianPesanWa = { judul: string; baris: Array<string | false | null | undefined> };

export function susunPesanWa(p: {
  judul: string;
  salam: string;
  bagian: BagianPesanWa[];
  penutup?: string;
}): string {
  const lines = [`*${p.judul.toUpperCase()}*`, p.salam];
  for (const bagian of p.bagian) {
    const isi = bagian.baris.filter((baris): baris is string => Boolean(baris));
    if (!isi.length) continue;
    lines.push("", `*${bagian.judul}*`, ...isi);
  }
  if (p.penutup) lines.push("", p.penutup);
  return lines.join("\n");
}
