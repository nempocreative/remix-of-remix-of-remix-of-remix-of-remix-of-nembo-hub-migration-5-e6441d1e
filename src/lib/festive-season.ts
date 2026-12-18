/** Musim Natal & Tahun Baru: 1 Desember s.d. 7 Januari, dihitung dalam WIB
 *  supaya server dan browser selalu sepakat. */
const WIB_OFFSET_MS = 7 * 60 * 60 * 1000;

export function festiveSeason(now: Date): { active: boolean; newYear: number } {
  const wib = new Date(now.getTime() + WIB_OFFSET_MS);
  const month = wib.getUTCMonth();
  const day = wib.getUTCDate();
  const year = wib.getUTCFullYear();
  const active = month === 11 || (month === 0 && day <= 7);
  return { active, newYear: month === 11 ? year + 1 : year };
}
