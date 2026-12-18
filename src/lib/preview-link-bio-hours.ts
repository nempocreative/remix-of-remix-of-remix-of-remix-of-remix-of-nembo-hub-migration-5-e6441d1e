/** Opening hours of the made-up sample business on the example link-bio page, in Jakarta time (WIB). */
export const SAMPLE_OPEN_HOUR = 9;
export const SAMPLE_CLOSE_HOUR = 22;

export const SAMPLE_HOURS = [
  { day: "Senin – Jumat", label: "09.00 – 22.00" },
  { day: "Sabtu – Minggu", label: "09.00 – 22.00" },
];

/** True from 09.00 up to, but not including, 22.00 WIB (UTC+7), whatever the visitor's own time zone. */
export function isOpenNow(now: Date): boolean {
  const hour = (now.getUTCHours() + 7) % 24;
  return hour >= SAMPLE_OPEN_HOUR && hour < SAMPLE_CLOSE_HOUR;
}
