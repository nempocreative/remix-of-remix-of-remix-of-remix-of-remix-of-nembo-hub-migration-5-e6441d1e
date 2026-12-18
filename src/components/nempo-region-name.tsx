import { useEffect, useState } from "react";
import { openRegions } from "@/data/community-recruitment";

/** "Nempo" diikuti nama wilayah yang sedang dibuka, berganti halus tiap beberapa detik. */
export function NempoRegionName() {
  const [{ index, previous }, setStep] = useState({ index: 0, previous: -1 });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setStep((step) => ({ index: (step.index + 1) % openRegions.length, previous: step.index }));
    }, 2800);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <span
      data-nempo-region
      aria-label={`Nempo ${openRegions.join(", ")}`}
      className="inline-flex items-baseline gap-[0.28em]"
    >
      <span>Nempo</span>
      {/* Semua nama ditumpuk di satu sel supaya lebarnya tetap dan pergantiannya saling melebur. */}
      <span aria-hidden="true" className="inline-grid text-[#ffd84d]">
        {openRegions.map((region, i) => {
          const state = i === index ? "active" : i === previous ? "leaving" : "waiting";
          return (
            <span
              key={region}
              data-state={state}
              className={
                "col-start-1 row-start-1 origin-left will-change-transform " +
                (state === "active"
                  ? previous === -1
                    ? ""
                    : "animate-[nempo-region-in_.75s_cubic-bezier(.34,1.56,.64,1)_both]"
                  : state === "leaving"
                    ? "animate-[nempo-region-out_.38s_cubic-bezier(.55,0,.8,.3)_both]"
                    : "opacity-0")
              }
            >
              {region}
            </span>
          );
        })}
      </span>
    </span>
  );
}
