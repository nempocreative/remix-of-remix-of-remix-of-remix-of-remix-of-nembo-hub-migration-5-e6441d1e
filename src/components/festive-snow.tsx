import type { CSSProperties } from "react";
import { useRouterState } from "@tanstack/react-router";
import { festiveSeason } from "@/lib/festive-season";

/** Halaman pratinjau produk tampil apa adanya, tanpa hiasan musiman. */
const SKIP_PREFIXES = ["/preview", "/wedding-invitation/tema"];
const FLAKES = Array.from({ length: 36 }, (_, i) => i);

/** Salju turun di atas seluruh halaman selama musim Natal & Tahun Baru. */
export function FestiveSnow() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  if (!festiveSeason(new Date()).active) return null;
  if (SKIP_PREFIXES.some((p) => pathname.startsWith(p))) return null;
  return (
    <div className="festive-snow" aria-hidden="true">
      {FLAKES.map((i) => {
        const big = i % 5 === 0;
        // Jatuh (lurus, kecepatan tetap) dan ayunan (halus, bolak-balik) dipisah ke dua elemen
        // supaya arah serpihan tidak pernah berbelok mendadak.
        const fall = {
          left: `${(i * 37 + 11) % 100}%`,
          "--snow-opacity": 0.5 + ((i * 3) % 4) * 0.12,
          animationDuration: `${14 + ((i * 7) % 11)}s`,
          animationDelay: `-${(i * 2.3) % 24}s`,
        } as CSSProperties;
        const sway = {
          "--snow-size": `${big ? 12 + (i % 3) * 2 : 4 + (i % 4) * 1.5}px`,
          "--snow-drift": `${10 + ((i * 13) % 5) * 5}px`,
          animationDuration: `${3.6 + ((i * 5) % 7) * 0.5}s`,
          animationDelay: `-${(i * 0.9) % 5}s`,
        } as CSSProperties;
        return (
          <span key={i} className="festive-flake" style={fall}>
            <span className={big ? "festive-flake-body festive-flake-star" : "festive-flake-body"} style={sway}>{big ? "❄" : null}</span>
          </span>
        );
      })}
    </div>
  );
}
