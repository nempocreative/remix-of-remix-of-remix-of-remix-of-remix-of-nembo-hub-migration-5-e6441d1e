import { susunPesanWa } from "@/lib/wa-message";
export const YEARBOOK_PHOTO_MAX_BYTES = 8 * 1024 * 1024;
export const YEARBOOK_PHOTO_NAME_MAX = 50;
export const YEARBOOK_PHOTO_CAPTION_MAX = 140;
export const YEARBOOK_PHOTO_DEFAULT_NAME = "Teman sekelas";

export const YEARBOOK_PHOTO_MIME_EXTENSIONS = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
} as const;

export type YearbookPhotoMime = keyof typeof YEARBOOK_PHOTO_MIME_EXTENSIONS;

type PhotoMetadata = { size: number; type: string };

export type YearbookPhotoValidation =
  | {
      ok: true;
      data: {
        name: string;
        caption: string | null;
        mimeType: YearbookPhotoMime;
        extension: string;
      };
    }
  | { ok: false; error: string };

export function validateYearbookPhotoSubmission(
  name: unknown,
  caption: unknown,
  photo: PhotoMetadata | null,
): YearbookPhotoValidation {
  const cleanName = typeof name === "string" ? name.trim().replace(/\s+/g, " ") : "";
  const cleanCaption = typeof caption === "string" ? caption.trim().replace(/\r\n/g, "\n") : "";

  if (cleanName.length > YEARBOOK_PHOTO_NAME_MAX) {
    return { ok: false, error: `Nama maksimal ${YEARBOOK_PHOTO_NAME_MAX} huruf.` };
  }
  if (cleanCaption.length > YEARBOOK_PHOTO_CAPTION_MAX) {
    return { ok: false, error: `Cerita singkat maksimal ${YEARBOOK_PHOTO_CAPTION_MAX} huruf.` };
  }
  if (!photo) return { ok: false, error: "Pilih satu foto momen sekolah dulu, ya." };
  if (!Number.isFinite(photo.size) || photo.size <= 0) {
    return { ok: false, error: "Fotonya kosong atau tidak bisa dibaca. Coba pilih foto lain." };
  }
  if (!(photo.type in YEARBOOK_PHOTO_MIME_EXTENSIONS)) {
    return { ok: false, error: "Format foto harus JPG, PNG, atau WebP." };
  }
  if (photo.size > YEARBOOK_PHOTO_MAX_BYTES) {
    return { ok: false, error: "Ukuran foto maksimal 8 MB. Kecilkan dulu, lalu coba lagi." };
  }

  const mimeType = photo.type as YearbookPhotoMime;
  return {
    ok: true,
    data: {
      name: cleanName || YEARBOOK_PHOTO_DEFAULT_NAME,
      caption: cleanCaption || null,
      mimeType,
      extension: YEARBOOK_PHOTO_MIME_EXTENSIONS[mimeType],
    },
  };
}

/** Pesan WhatsApp untuk mengirim foto momen; fotonya dilampirkan pengirim di chat. */
export function yearbookPhotoWaUrl(waUrl: string, name: string, caption: string): string {
  const cleanName = name.trim().replace(/\s+/g, " ").slice(0, YEARBOOK_PHOTO_NAME_MAX) || YEARBOOK_PHOTO_DEFAULT_NAME;
  const cleanCaption = caption.trim().slice(0, YEARBOOK_PHOTO_CAPTION_MAX);
  const text = susunPesanWa({
    judul: "Foto momen yearbook",
    salam: "Halo Nempo, saya mau kirim foto momen sekolah untuk yearbook.",
    bagian: [
      { judul: "Pengirim", baris: [`Nama: ${cleanName}`] },
      { judul: "Cerita singkat", baris: [cleanCaption] },
    ],
    penutup: "Fotonya saya lampirkan di chat ini.",
  });
  return `${waUrl}?text=${encodeURIComponent(text)}`;
}
