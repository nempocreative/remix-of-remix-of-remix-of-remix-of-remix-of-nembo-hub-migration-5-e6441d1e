import { Minus, Plus, X } from "lucide-react";
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerTitle } from "@/components/ui/drawer";
import { familyGathering as fg, fgTeksPeserta, fgTotalPeserta, type FgPeserta } from "@/data/family-gathering-garut";

/** Batas isian satu kelompok usia: bilangan bulat 0 sampai 1000. */
export const batasPeserta = (n: number) => Math.max(0, Math.min(1000, Number.isFinite(n) ? Math.floor(n) : 0));

type Props = { open: boolean; onOpenChange: (buka: boolean) => void; peserta: FgPeserta; onAtur: (id: keyof FgPeserta, n: number) => void; minimal: number; kurang: boolean };

/** Lembar "Tambahkan peserta": dewasa, anak, dan balita. Dipakai halaman Family Gathering dan kartu pemesanan di beranda. */
export function PesertaDrawer({ open, onOpenChange, peserta, onAtur, minimal, kurang }: Props) {
  const total = fgTotalPeserta(peserta);
  return (
    <Drawer open={open} onOpenChange={onOpenChange} shouldScaleBackground={false}>
      <DrawerContent className="mx-auto max-h-dvh max-w-md rounded-t-3xl border-0 bg-card pb-[max(1rem,env(safe-area-inset-bottom))] text-foreground">
        <div className="flex items-center gap-3 border-b border-border px-5 py-4">
          <DrawerClose aria-label="Tutup" className="grid size-9 shrink-0 place-items-center rounded-full text-foreground hover:bg-secondary"><X className="size-5" /></DrawerClose>
          <DrawerTitle className="text-lg font-extrabold tracking-wide text-brand-navy">TAMBAHKAN PESERTA</DrawerTitle>
        </div>
        <DrawerDescription className="sr-only">Isi jumlah peserta dewasa, anak, dan balita.</DrawerDescription>
        <ul className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5">
          {fg.usia.map((u) => { const n = peserta[u.id]; return (
            <li key={u.id} className="flex items-center gap-3 border-b border-border py-4">
              <span className="min-w-0 flex-1"><span className="block text-base font-bold">{u.label}</span><span className="block text-xs text-muted-foreground">{u.ket}</span></span>
              <button type="button" aria-label={`Kurangi ${u.label}`} disabled={n <= 0} onClick={() => onAtur(u.id, n - 1)} className="grid size-11 shrink-0 place-items-center rounded-full bg-secondary text-foreground transition disabled:opacity-40"><Minus className="size-5" /></button>
              <input aria-label={`Jumlah ${u.label}`} type="number" inputMode="numeric" min={0} max={1000} value={n === 0 ? "" : n} placeholder="0" onChange={(e) => onAtur(u.id, Number(e.target.value))} className="h-11 w-14 shrink-0 rounded-lg bg-transparent text-center text-lg font-bold text-foreground outline-hidden placeholder:text-foreground focus:bg-secondary [appearance:textfield]" />
              <button type="button" aria-label={`Tambah ${u.label}`} disabled={n >= 1000} onClick={() => onAtur(u.id, n + 1)} className="grid size-11 shrink-0 place-items-center rounded-full bg-brand-sky text-brand transition disabled:opacity-40"><Plus className="size-5" /></button>
            </li>
          ); })}
        </ul>
        <div className="px-5 pt-4">
          <p role="status" className={`mb-3 text-center text-sm ${kurang && total < minimal ? "font-semibold text-destructive" : "text-muted-foreground"}`}>
            {total < minimal ? `Isi dulu jumlah pesertanya, minimal ${minimal} orang. Angkanya juga bisa diketik langsung.` : `Total ${fgTeksPeserta(peserta)}`}
          </p>
          <DrawerClose className="flex h-14 w-full items-center justify-center rounded-full bg-brand text-base font-bold text-primary-foreground shadow-lg">Selesai</DrawerClose>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
