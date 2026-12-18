import { Layout } from "@/components/layout";
import { SEO } from "@/components/seo";
import { CommunityApplicationForm } from "@/components/community-application-form";
import { CommunityRequirements } from "@/components/community-requirements";
import { NempoOrganizerVideo } from "@/components/nempo-organizer-video";
import welcomeVideoUrl from "@/assets/videos/kala-muda-welcome-hd.mp4";
import welcomePosterUrl from "@/assets/videos/kala-muda-welcome-poster.webp";
import { ArrowDown, MapPin, FolderOpen, Handshake, GraduationCap, CalendarHeart } from "lucide-react";
import { openRegions } from "@/data/community-recruitment";

export default function RecruitmentPage() {
  return (
    <Layout>
      <SEO
        title="Recruitment — Gabung Nempo Community × Kala Muda"
        description="Gabung Nempo Community × Kala Muda untuk siswa SMK, mahasiswa, dan fresh graduate. Berkarya dalam tim dan dapatkan sertifikat setelah minimal 6 bulan aktif."
        keywords="recruitment Nempo Community × Kala Muda, open recruitment, komunitas anak muda Jawa Barat, gabung komunitas"
        path="/recruitment"
      />

      <main className="min-h-screen overflow-hidden bg-[#f5f5ff] text-[#37215b]">
        {/* ===== HEADER ===== */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#39205f] via-[#5b2a86] to-[#a62f78] text-white">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#ffd84d]/15 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-[#f7b8dc]/20 blur-3xl"
          />
          <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-14 lg:px-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#7dffb0] opacity-70 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#7dffb0]" />
              </span>
              Pendaftaran dibuka
            </span>
            <h1 className="mt-5 max-w-2xl text-[2.4rem] font-black leading-[1.02] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
              Gabung bareng <span className="text-[#ffd84d]">Nempo Community × Kala Muda.</span>
            </h1>
            <p className="mt-4 max-w-md text-sm leading-6 text-white/80 sm:text-base sm:leading-7">
              Isi formulir 1 menit, lalu tim kami menghubungimu lewat WhatsApp.
            </p>

            <div className="mt-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/60">Wilayah yang dibuka</p>
              <ul className="mt-2.5 flex flex-wrap gap-2">
                {openRegions.map((region) => (
                  <li
                    key={region}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3 py-1.5 text-xs font-bold ring-1 ring-inset ring-white/20"
                  >
                    <MapPin className="h-3 w-3 text-[#ffd84d]" />
                    {region}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
              <a
                href="#gabung"
                className="inline-flex items-center gap-2 rounded-full bg-[#ffd84d] px-7 py-3.5 text-sm font-black text-[#39205f] shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:bg-[#ffe27a]"
              >
                Daftar sekarang
                <ArrowDown className="h-4 w-4" />
              </a>
              <span className="text-xs font-semibold text-white/75">Gratis · untuk SMK, kuliah, fresh graduate</span>
            </div>
          </div>
        </section>

        {/* ===== VIDEO SELAMAT DATANG ===== */}
        <section className="bg-gradient-to-b from-[#efe9fb] to-[#f5f5ff]">
          <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#a62f78]">Selamat datang</p>
            <h2 className="mt-2 text-2xl font-black leading-tight tracking-[-0.035em] sm:text-3xl">
              Hai, calon keluarga Nempo Community × Kala Muda!
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-[#62677c]">
              Kreator, fotografer, desainer, sampai anak event, semua punya tempat di sini.
            </p>
            <NempoOrganizerVideo
              src={welcomeVideoUrl}
              poster={welcomePosterUrl}
              label="Video selamat datang Nempo Community × Kala Muda"
              sectionLabel="Video selamat datang Nempo Community × Kala Muda"
              className="mt-6 overflow-hidden rounded-[2rem] bg-white shadow-[0_20px_50px_rgba(61,42,113,.16)] ring-1 ring-[#e5d3e6]"
            />
          </div>
        </section>

        {/* ===== PERKS ===== */}
        <section>
          <div className="mx-auto max-w-7xl px-4 pb-10 pt-2 sm:px-6 sm:pb-14 lg:px-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#a62f78]">Kenapa gabung</p>
            <h2 className="mt-2 text-2xl font-black tracking-[-0.035em] sm:text-3xl">Yang kamu dapat</h2>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {[
                { icon: CalendarHeart, t: "Terlibat di event", d: "Jadi bagian tim di acara Nempo Community × Kala Muda.", tone: "bg-[#a62f78]" },
                { icon: GraduationCap, t: "Belajar langsung", d: "Asah skill kreatif, konten, dan organisasi.", tone: "bg-[#6e4bb4]" },
                { icon: Handshake, t: "Relasi baru", d: "Kenalan dengan kreator se-Jawa Barat.", tone: "bg-[#2f7fd6]" },
                { icon: FolderOpen, t: "Portofolio nyata", d: "Pengalaman yang bisa kamu tunjukkan.", tone: "bg-[#e08a1e]" },
              ].map(({ icon: Icon, t, d, tone }) => (
                <div
                  key={t}
                  className="rounded-3xl bg-white p-4 shadow-[0_8px_25px_rgba(61,42,113,.07)] ring-1 ring-[#ece8f7] transition hover:-translate-y-1 hover:shadow-[0_16px_35px_rgba(61,42,113,.12)] sm:p-5"
                >
                  <span className={`flex h-10 w-10 items-center justify-center rounded-2xl text-white ${tone}`}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <p className="mt-4 text-sm font-extrabold leading-snug text-[#37215b]">{t}</p>
                  <p className="mt-1 text-xs leading-5 text-[#62677c]">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <CommunityRequirements surface="bg-gradient-to-b from-white to-[#f2f3ff]" />

        {/* ===== FORM ===== */}
        <section id="gabung" className="scroll-mt-24 bg-gradient-to-b from-[#f2f3ff] to-[#e9e6fb]">
          <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#a62f78]">Langkah terakhir</p>
            <h2 className="mt-2 text-2xl font-black tracking-[-0.035em] sm:text-3xl">Formulir pendaftaran</h2>
            <p className="mt-2 mb-6 max-w-md text-sm leading-6 text-[#62677c]">
              Cuma butuh 1 menit. Isianmu langsung dibuka di WhatsApp resmi Nempo Community × Kala Muda.
            </p>
            <CommunityApplicationForm />
          </div>
        </section>
      </main>
    </Layout>
  );
}
