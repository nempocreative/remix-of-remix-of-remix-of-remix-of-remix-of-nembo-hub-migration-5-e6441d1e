import { useState } from "react";
import { z } from "zod";
import { CheckCircle2, MessageCircle, Send } from "lucide-react";
import { NEMPO_WA_NUMBER } from "@/lib/contact";
import { applicationWaUrl, hobbyOptions, interestOptions, originOptions, originLabels, closedRegions, openRegions, socialPlatforms, normalizeSocialHandle } from "@/data/community-recruitment";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectSeparator, SelectTrigger, SelectValue } from "@/components/ui/select";

const applicationSchema = z.object({
  full_name: z
    .string()
    .trim()
    .min(3, "Nama minimal 3 huruf")
    .max(100, "Nama maksimal 100 huruf"),
  email: z
    .string()
    .trim()
    .email("Alamat email belum benar")
    .max(255, "Email terlalu panjang"),
  whatsapp: z
    .string()
    .trim()
    .regex(/^[0-9+\-\s]{9,16}$/, "Nomor WhatsApp belum benar"),
  social_platform: z.enum(socialPlatforms),
  social_handle: z
    .string()
    .transform(normalizeSocialHandle)
    .pipe(
      z
        .string()
        .min(2, "Isi nama akun medsosmu")
        .max(30, "Nama akun maksimal 30 karakter")
        .regex(/^[A-Za-z0-9._]+$/, "Nama akun hanya huruf, angka, titik, dan garis bawah"),
    ),
  interest: z.string().min(1, "Pilih salah satu minat"),
  origin_type: z.string().min(1, "Pilih salah satu asal"),
  region: z.enum(openRegions).or(z.literal("")),
  origin_name: z
    .string()
    .trim()
    .max(150, "Nama asal maksimal 150 karakter")
    .optional(),
  hobby: z.string().optional(),
  hobby_other: z.string().trim().max(100, "Hobi maksimal 100 karakter").optional(),
  reason: z
    .string()
    .trim()
    .max(1000, "Cerita maksimal 1000 karakter")
    .optional(),
}).superRefine((data, ctx) => {
  if (data.origin_type !== "Umum" && data.origin_type && !data.origin_name) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["origin_name"],
      message:
        data.origin_type === "Sekolah"
          ? "Isi nama sekolahmu"
          : "Isi nama kampusmu",
    });
  }
  if ((data.hobby || "").split(",").includes("Lainnya") && !data.hobby_other) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["hobby_other"], message: "Tulis hobimu" });
  }
});

type ApplicationForm = z.input<typeof applicationSchema>;

const emptyForm: ApplicationForm = {
  full_name: "",
  email: "",
  whatsapp: "",
  social_platform: "Instagram",
  social_handle: "",
  interest: "",
  origin_type: "",
  region: "",
  origin_name: "",
  hobby: "",
  hobby_other: "",
  reason: "",
};

/** Label dan contoh isian nama asal sesuai kategori yang dipilih. */
const originNameLabel: Record<string, { label: string; placeholder: string }> = {
  Sekolah: { label: "Nama SMK", placeholder: "Misal: SMKN 1 Garut" },
  Kuliah: { label: "Nama kampus", placeholder: "Misal: Universitas Garut" },
  Umum: { label: "Sekolah / kampus terakhir (opsional)", placeholder: "Nama sekolah atau kampus tempat kamu lulus" },
};

const inputClass =
  "w-full rounded-2xl border border-[#d8def5] bg-white px-4 py-3 text-sm text-[#37215b] outline-none transition placeholder:text-[#a8a6c2] focus:border-[#a62f78] focus:ring-2 focus:ring-[#a62f78]/15";
const labelClass =
  "mb-1.5 block text-xs font-bold uppercase tracking-[0.08em] text-[#5f5578]";

/**
 * Formulir open recruitment Nempo Community × Kala Muda. Satu sumber untuk halaman
 * Komunitas dan halaman Recruitment supaya pengisiannya selalu sama.
 *
 * Alur: isian divalidasi, lalu WhatsApp resmi Nempo dibuka dengan pesan
 * terisi otomatis, dan salinan isian disimpan ke arsip komunitas.
 */
export function CommunityApplicationForm() {
  const [form, setForm] = useState<ApplicationForm>(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<keyof ApplicationForm, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [waUrl, setWaUrl] = useState("");

  const updateField = (field: keyof ApplicationForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const parsed = applicationSchema.safeParse(form);
    if (!parsed.success) {
      const fieldErrors: Partial<Record<keyof ApplicationForm, string>> = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as keyof ApplicationForm;
        if (!fieldErrors[field]) fieldErrors[field] = issue.message;
      }
      setErrors(fieldErrors);
      return;
    }

    const hobby = (parsed.data.hobby || "").split(",").filter(Boolean).map((h) => (h === "Lainnya" ? parsed.data.hobby_other || "" : h)).filter(Boolean).join(", ");
    const url = applicationWaUrl({ ...parsed.data, hobby });
    setWaUrl(url);
    // Dibuka di sini, masih dalam gestur klik, supaya tidak diblokir peramban.
    window.open(url, "_blank", "noopener,noreferrer");

    // Isian hanya dikirim lewat WhatsApp; tidak ada salinan yang disimpan di database.
    setSubmitted(true);
  };

  return (
    <div className="rounded-[2rem] border border-[#e5e2f5] bg-white p-6 shadow-[0_20px_50px_rgba(61,42,113,.10)] sm:p-8">
      {submitted ? (
        <div className="flex h-full min-h-[320px] flex-col items-center justify-center text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#a62f78]/10">
            <CheckCircle2 className="h-8 w-8 text-[#a62f78]" />
          </div>
          <h3 className="mt-5 text-xl font-black text-[#37215b]">
            Pendaftaranmu sudah masuk!
          </h3>
          <p className="mt-2 max-w-sm text-sm leading-6 text-[#62677c]">
            Terima kasih, {form.full_name.split(" ")[0]}. Isian formulirmu sudah
            dibuka di WhatsApp Nempo — tinggal tekan kirim di sana supaya tim
            kami langsung membacanya.
          </p>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#a62f78] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#7b2866]/25 transition hover:-translate-y-0.5 hover:bg-[#862761]"
          >
            <MessageCircle className="h-4 w-4" />
            Buka WhatsApp lagi
          </a>
          <button
            type="button"
            onClick={() => {
              setForm(emptyForm);
              setSubmitted(false);
              setWaUrl("");
            }}
            className="mt-5 text-sm font-bold text-[#a62f78] underline-offset-4 hover:underline"
          >
            Daftarkan orang lain
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="full_name" className={labelClass}>
                Nama lengkap
              </label>
              <input
                id="full_name"
                type="text"
                value={form.full_name}
                onChange={(e) => updateField("full_name", e.target.value)}
                placeholder="Nama kamu"
                className={inputClass}
                maxLength={100}
              />
              {errors.full_name && (
                <p className="mt-1.5 text-xs font-semibold text-[#c2274f]">
                  {errors.full_name}
                </p>
              )}
            </div>
            <div>
              <label htmlFor="whatsapp" className={labelClass}>
                Nomor WhatsApp
              </label>
              <input
                id="whatsapp"
                type="tel"
                value={form.whatsapp}
                onChange={(e) => updateField("whatsapp", e.target.value)}
                placeholder="08xxxxxxxxxx"
                className={inputClass}
                maxLength={16}
              />
              {errors.whatsapp && (
                <p className="mt-1.5 text-xs font-semibold text-[#c2274f]">
                  {errors.whatsapp}
                </p>
              )}
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="email" className={labelClass}>
                Email
              </label>
              <input
                id="email"
                type="email"
                value={form.email}
                onChange={(e) => updateField("email", e.target.value)}
                placeholder="nama@email.com"
                className={inputClass}
                maxLength={255}
              />
              {errors.email && (
                <p className="mt-1.5 text-xs font-semibold text-[#c2274f]">
                  {errors.email}
                </p>
              )}
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="social_handle" className={labelClass}>
                Nama akun medsos
              </label>
              <p id="social_handle_hint" className="-mt-1 mb-2 text-xs leading-relaxed text-[#6d6488]">
                Pilih salah satu: <strong className="font-bold text-[#a62f78]">Instagram</strong> atau <strong className="font-bold text-[#a62f78]">TikTok</strong>, lalu tulis nama akunmu. Cukup satu akun yang paling aktif.
              </p>
              <div className="grid gap-2 sm:grid-cols-[auto_minmax(0,1fr)]">
                <div role="radiogroup" aria-label="Pilih media sosial" className="grid grid-cols-2 gap-1 rounded-2xl bg-[#f1effa] p-1">
                  {socialPlatforms.map((platform) => {
                    const active = form.social_platform === platform;
                    return (
                      <button
                        key={platform}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => updateField("social_platform", platform)}
                        className={
                          "rounded-xl px-4 py-2.5 text-xs font-bold transition " +
                          (active
                            ? "bg-[#a62f78] text-white shadow-sm"
                            : "text-[#5f5578] hover:bg-white/70")
                        }
                      >
                        {platform}
                      </button>
                    );
                  })}
                </div>
                <div className="relative">
                  <span aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm font-bold text-[#a8a6c2]">
                    @
                  </span>
                  <input
                    id="social_handle"
                    aria-describedby="social_handle_hint"
                    type="text"
                    inputMode="text"
                    autoCapitalize="none"
                    autoCorrect="off"
                    spellCheck={false}
                    value={form.social_handle}
                    onChange={(e) => updateField("social_handle", e.target.value.replace(/^@+/, ""))}
                    placeholder={`nama akun ${form.social_platform}`}
                    className={inputClass + " pl-9"}
                    maxLength={31}
                  />
                </div>
              </div>
              {errors.social_handle && (
                <p className="mt-1.5 text-xs font-semibold text-[#c2274f]">
                  {errors.social_handle}
                </p>
              )}
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="community_region" className={labelClass}>Wilayah Nempo Community × Kala Muda</label>
              <Select value={form.region} onValueChange={(value) => updateField("region", value)}>
                <SelectTrigger id="community_region" className="h-12 rounded-2xl border-[#d8def5] bg-white px-4 text-sm text-[#37215b] shadow-none focus:border-[#a62f78] focus:ring-2 focus:ring-[#a62f78]/15 data-[placeholder]:text-[#a8a6c2]">
                  <SelectValue placeholder="Pilih wilayah" />
                </SelectTrigger>
                <SelectContent
                  side="bottom"
                  align="start"
                  sideOffset={6}
                  className="max-h-64 w-(--radix-select-trigger-width) rounded-2xl border-border shadow-xl"
                >
                  <SelectGroup>
                    <SelectLabel className="px-3 pb-1 pt-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[#a62f78]">
                      Dibuka saat ini
                    </SelectLabel>
                    {openRegions.map((region) => (
                      <SelectItem
                        key={region}
                        value={region}
                        className="mb-1 rounded-xl bg-[#fbeaf4] py-2.5 pl-3 text-sm font-bold text-[#a62f78] focus:bg-[#a62f78] focus:text-white"
                      >
                        {region}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                  <SelectSeparator />
                  <SelectGroup>
                    <SelectLabel className="px-3 pb-1 pt-2 text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                      Belum dibuka
                    </SelectLabel>
                    {closedRegions.map((region) => (
                      <SelectItem key={region} value={region} disabled className="rounded-xl py-2.5 pl-3 text-sm">
                        {region}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
              {errors.region && <p className="mt-1.5 text-xs font-semibold text-destructive">{errors.region}</p>}
            </div>
            <div className="sm:col-span-2">
              <span className={labelClass}>Asal</span>
              <div className="grid grid-cols-3 gap-2.5">
                {originOptions.map((option) => {
                  const active = form.origin_type === option;
                  return (
                    <Button
                      key={option}
                      type="button"
                      variant={active ? "default" : "outline"}
                      aria-pressed={active}
                      onClick={() => updateField("origin_type", option)}
                      className="h-auto min-h-12 whitespace-normal px-2 py-3 text-center text-xs font-bold sm:text-sm"
                    >
                      {originLabels[option]}
                    </Button>
                  );
                })}
              </div>
              {errors.origin_type && (
                <p className="mt-1.5 text-xs font-semibold text-[#c2274f]">{errors.origin_type}</p>
              )}
              {form.origin_type && (
                <div className="mt-3">
                  <label htmlFor="origin_name" className={labelClass}>
                    {originNameLabel[form.origin_type]?.label}
                  </label>
                  <input
                    id="origin_name"
                    type="text"
                    value={form.origin_name}
                    onChange={(e) => updateField("origin_name", e.target.value)}
                    placeholder={originNameLabel[form.origin_type]?.placeholder}
                    className={inputClass}
                    maxLength={150}
                  />
                  {errors.origin_name && (
                    <p className="mt-1.5 text-xs font-semibold text-[#c2274f]">{errors.origin_name}</p>
                  )}
                </div>
              )}
            </div>
            <div className="sm:col-span-2">
              <span className={labelClass}>Hobi <span className="font-medium normal-case text-[#a8a6c2]">(opsional, boleh pilih lebih dari satu)</span></span>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {hobbyOptions.map((option) => {
                  const picked = (form.hobby || "").split(",").filter(Boolean);
                  const active = picked.includes(option);
                  return (
                    <button
                      key={option}
                      type="button"
                      aria-pressed={active}
                      onClick={() => updateField("hobby", (active ? picked.filter((h) => h !== option) : [...picked, option]).join(","))}
                      className={`rounded-2xl border px-3 py-3 text-center text-xs font-bold transition sm:text-sm ${
                        active
                          ? "border-[#a62f78] bg-[#a62f78] text-white shadow-md shadow-[#a62f78]/20"
                          : "border-[#d8def5] bg-[#faf9ff] text-[#37215b] hover:border-[#a62f78]/40"
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
              {errors.hobby && (
                <p className="mt-1.5 text-xs font-semibold text-[#c2274f]">{errors.hobby}</p>
              )}
              {(form.hobby || "").split(",").includes("Lainnya") && (
                <div className="mt-3">
                  <label htmlFor="hobby_other" className={labelClass}>Tulis hobimu</label>
                  <input
                    id="hobby_other"
                    type="text"
                    value={form.hobby_other}
                    onChange={(e) => updateField("hobby_other", e.target.value)}
                    placeholder="Misal: Melukis, Teater, Olahraga"
                    className={inputClass}
                    maxLength={100}
                  />
                  {errors.hobby_other && (
                    <p className="mt-1.5 text-xs font-semibold text-[#c2274f]">{errors.hobby_other}</p>
                  )}
                </div>
              )}
            </div>
            <div className="sm:col-span-2">
              <span className={labelClass}>Minat utama</span>
              <div className="grid grid-cols-2 gap-2.5">
                {interestOptions.map((option) => {
                  const active = form.interest === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => updateField("interest", option)}
                      className={`rounded-2xl border px-3 py-3 text-left text-xs font-bold transition sm:text-sm ${
                        active
                          ? "border-[#a62f78] bg-[#a62f78] text-white shadow-md shadow-[#a62f78]/20"
                          : "border-[#d8def5] bg-[#faf9ff] text-[#37215b] hover:border-[#a62f78]/40"
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
              {errors.interest && (
                <p className="mt-1.5 text-xs font-semibold text-[#c2274f]">
                  {errors.interest}
                </p>
              )}
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="reason" className={labelClass}>
                Ceritakan sedikit tentang kamu{" "}
                <span className="font-medium normal-case text-[#a8a6c2]">
                  (opsional)
                </span>
              </label>
              <textarea
                id="reason"
                value={form.reason}
                onChange={(e) => updateField("reason", e.target.value)}
                placeholder="Apa yang ingin kamu lakukan bersama komunitas ini?"
                rows={4}
                className={`${inputClass} resize-none`}
                maxLength={1000}
              />
              {errors.reason && (
                <p className="mt-1.5 text-xs font-semibold text-[#c2274f]">
                  {errors.reason}
                </p>
              )}
            </div>
          </div>

          <button
            type="submit"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#a62f78] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#7b2866]/25 transition hover:-translate-y-0.5 hover:bg-[#862761] disabled:translate-y-0 disabled:opacity-60"
          >
                          <>
                Kirim pendaftaran ke WhatsApp
                <Send className="h-4 w-4" />
              </>
          </button>
          <p className="mt-3 text-center text-[11px] leading-5 text-[#a8a6c2]">
            Isianmu dibuka di WhatsApp resmi Nempo {NEMPO_WA_NUMBER} — tinggal
            tekan kirim. Data ini hanya dipakai untuk menghubungimu soal
            kegiatan komunitas.
          </p>
        </form>
      )}
    </div>
  );
}
