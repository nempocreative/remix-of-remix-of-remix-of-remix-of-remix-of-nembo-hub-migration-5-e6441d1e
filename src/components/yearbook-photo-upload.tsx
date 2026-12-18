import { useState, type CSSProperties, type FormEvent } from "react";
import { Camera, CheckCircle2, MessageCircle, Send } from "lucide-react";
import { NEMPO_WA_URL } from "@/lib/contact";
import { YEARBOOK_PHOTO_CAPTION_MAX, YEARBOOK_PHOTO_NAME_MAX, yearbookPhotoWaUrl } from "@/lib/yearbook-photo";

const INK = "#141c3f";
const INK_SOFT = "#565f88";
const LINE = "#dbe1f6";
const ACCENT = "#2b3fd8";
const CREAM = "#fff6dc";
const hand: CSSProperties = { fontFamily: '"Caveat", "Segoe Script", cursive' };

export function YearbookPhotoUpload() {
  const [name, setName] = useState("");
  const [caption, setCaption] = useState("");
  const [waUrl, setWaUrl] = useState<string | null>(null);

  const send = (event: FormEvent) => {
    event.preventDefault();
    const url = yearbookPhotoWaUrl(NEMPO_WA_URL, name, caption);
    setWaUrl(url);
    // Dibuka di sini, masih dalam gestur klik, supaya tidak diblokir peramban.
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <form
      onSubmit={send}
      className="relative mx-auto mt-10 max-w-3xl overflow-hidden rounded-[28px] border-2 p-5 text-left sm:p-7"
      style={{ borderColor: "rgba(242,160,7,.45)", background: `linear-gradient(155deg, ${CREAM}, #ffffff 68%)`, boxShadow: "0 30px 60px -36px rgba(20,28,63,.55)" }}
    >
      <div className="flex items-start gap-3">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl" style={{ background: ACCENT, color: "#fff" }}>
          <Camera className="h-5 w-5" />
        </span>
        <div>
          <p className="text-3xl leading-none sm:text-4xl" style={{ ...hand, color: ACCENT }}>
            Punya foto spesial di sekolah?
          </p>
          <p className="mt-2 text-sm leading-relaxed" style={{ color: INK_SOFT }}>
            Kirim momen terbaikmu lewat WhatsApp untuk dipilih ke yearbook. Foto tidak langsung tampil di galeri.
          </p>
        </div>
      </div>

      <div className="mt-5">
        <div className="grid content-start gap-3">
          <label className="grid gap-1.5">
            <span className="text-[11px] font-black uppercase tracking-[0.16em]" style={{ color: INK_SOFT }}>Nama kamu · boleh kosong</span>
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              maxLength={YEARBOOK_PHOTO_NAME_MAX}
              placeholder="Teman sekelas"
              className="h-11 rounded-xl border bg-white px-4 text-base outline-none transition-shadow focus:ring-2 disabled:opacity-70"
              style={{ borderColor: LINE, color: INK, "--tw-ring-color": "rgba(43,63,216,.35)" } as CSSProperties}
            />
          </label>
          <label className="grid gap-1.5">
            <span className="flex items-center justify-between gap-2 text-[11px] font-black uppercase tracking-[0.16em]" style={{ color: INK_SOFT }}>
              Cerita singkat · boleh kosong
              <span>{caption.length}/{YEARBOOK_PHOTO_CAPTION_MAX}</span>
            </span>
            <textarea
              value={caption}
              onChange={(event) => setCaption(event.target.value)}
              maxLength={YEARBOOK_PHOTO_CAPTION_MAX}
              rows={3}
              placeholder="Juara lomba antarkelas!"
              className="resize-none rounded-xl border bg-white px-4 py-3 text-base leading-relaxed outline-none transition-shadow focus:ring-2 disabled:opacity-70"
              style={{ borderColor: LINE, color: INK, "--tw-ring-color": "rgba(43,63,216,.35)" } as CSSProperties}
            />
          </label>
        </div>
      </div>

      {waUrl && (
        <div role="status" className="mt-4 flex items-start gap-2 rounded-2xl border p-4" style={{ borderColor: "#9ed8ba", background: "#edf9f1", color: "#166b43" }}>
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
          <div>
            <p className="text-sm font-black">WhatsApp sudah terbuka. Lampirkan fotonya di chat itu, lalu kirim.</p>
            <p className="mt-1 text-xs leading-relaxed">Nanti dipilih dulu sebelum dimasukkan ke yearbook.</p>
          </div>
        </div>
      )}

      <button
        type="submit"
        className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full px-6 text-sm font-black transition-transform hover:-translate-y-0.5"
        style={{ background: `linear-gradient(135deg, ${ACCENT}, #1d2a9e)`, color: "#ffffff", boxShadow: "0 16px 30px -16px rgba(43,63,216,.8)" }}
      >
        {waUrl ? <MessageCircle className="h-4 w-4" /> : <Send className="h-4 w-4" />}
        {waUrl ? "Buka WhatsApp lagi" : "Kirim foto lewat WhatsApp"}
      </button>
      <p className="mt-3 text-center text-xs leading-relaxed" style={{ color: INK_SOFT }}>
        Kirim foto milik sendiri dan minta izin teman yang ada di dalamnya.
      </p>
    </form>
  );
}
