import { Award, CheckCircle2, TrendingUp } from "lucide-react";
import { careerLevels, careerNote, certificateMinimumActiveMonths, communityRules } from "@/data/community-recruitment";

export function CommunityRequirements({
  surface = "bg-background",
}: {
  /** Latar bagian; halaman lain boleh memakai warna tema sendiri. */
  surface?: string;
}) {
  return (
    <section aria-label="Syarat, komitmen, dan jenjang karir Nempo Community × Kala Muda" className={`border-y border-border ${surface} text-foreground`}>
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <h2 className="text-2xl font-extrabold">Syarat & komitmen anggota</h2>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">Terbuka untuk siswa SMK, mahasiswa, dan fresh graduate yang ingin belajar, berkarya, dan tumbuh bersama.</p>

        <ul className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2">
          {communityRules.map((rule) => (
            <li key={rule} className="flex items-start gap-3 text-sm leading-6">
              <CheckCircle2 aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-primary" />
              <span>{rule}</span>
            </li>
          ))}
        </ul>

        <div className="mt-7 flex items-start gap-3 rounded-2xl border border-border border-l-4 bg-primary/5 p-4" style={{ borderLeftColor: "#a62f78" }}>
          <Award aria-hidden="true" className="mt-1 h-6 w-6 shrink-0 text-primary" />
          <div>
            <h3 className="text-base font-bold">Sertifikat keaktifan</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">Anggota mendapatkan sertifikat setelah aktif minimal {certificateMinimumActiveMonths} bulan. Aktif berarti ikut kegiatan, berkontribusi pada tugas atau proyek, dan berkomunikasi dengan tim—bukan sekadar terdaftar.</p>
          </div>
        </div>

        <div className="mt-7 border-t border-border pt-6">
          <div className="flex items-start gap-3">
            <TrendingUp aria-hidden="true" className="mt-1 h-6 w-6 shrink-0 text-primary" />
            <div>
              <h3 className="text-base font-bold">Jenjang karir setelah {certificateMinimumActiveMonths} bulan</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{careerNote}</p>
            </div>
          </div>

          <ol className="mt-5 grid gap-3 sm:grid-cols-2">
            {careerLevels.map((level) => (
              <li
                key={level.step}
                className="flex gap-3 rounded-xl border border-border border-l-4 bg-primary/5 p-3"
                style={{ borderLeftColor: level.accent }}
              >
                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-extrabold text-primary-foreground"
                  style={{ backgroundColor: level.accent }}
                >
                  {level.step}
                </span>
                <div>
                  <p className="text-sm font-bold">{level.title}</p>
                  <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-muted-foreground">
                    {level.timing}
                  </p>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">{level.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
