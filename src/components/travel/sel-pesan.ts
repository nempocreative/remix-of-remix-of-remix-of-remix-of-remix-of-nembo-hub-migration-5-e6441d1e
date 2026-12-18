/** Gaya sel isian kartu pemesanan perjalanan, dipakai kartu beranda dan bagian atas halaman Family Gathering supaya keduanya serupa. */
export const sel = "flex min-w-0 items-center gap-2.5 bg-card px-3 py-2 text-left transition-colors focus-within:bg-brand-sky lg:flex-1 lg:px-4 lg:py-2.5";
export const ikonSel = "size-[18px] shrink-0 text-brand";
export const labelSel = "block truncate text-[11px] font-semibold leading-4 text-muted-foreground";
export const isiSel = "block h-6 w-full min-w-0 max-w-full appearance-none bg-transparent text-left text-sm font-bold text-foreground outline-hidden";
export const nilaiSel = "block truncate text-sm leading-6";
export const kotakSel = "grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border lg:flex";
export const pilKota = (on: boolean) => `h-9 min-w-0 flex-1 truncate rounded-full border px-2 text-xs sm:px-4 font-bold transition-colors sm:text-sm lg:flex-none ${on ? "border-brand bg-brand-sky text-brand-navy" : "border-border bg-card text-muted-foreground hover:border-brand/40"}`;
