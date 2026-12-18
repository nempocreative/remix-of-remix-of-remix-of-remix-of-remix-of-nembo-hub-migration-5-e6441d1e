import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { waDonasiBaruUrl } from "@/data/donasi-bibit";
import { cariLomba, pesanDaftarLomba, validasiPendaftar } from "@/data/lomba";
import { yearbookPhotoWaUrl } from "@/lib/yearbook-photo";

const baca = (p: string) => readFileSync(resolve(process.cwd(), p), "utf8");

describe("semua formulir dikirim lewat WhatsApp", () => {
  it("donasi bibit membuka pesan WhatsApp berisi isian formulir", () => {
    const url = waDonasiBaruUrl({ nama: "Asep", whatsapp: "85712345678", jenisBibit: "Bibit kopi", jumlah: 12, catatan: "" });
    const teks = decodeURIComponent(url.split("?text=")[1] ?? "");
    expect(url.startsWith("https://wa.me/6285724981356?text=")).toBe(true);
    expect(teks).toContain("Atas nama: Asep");
    expect(teks).toContain("Bibit: Bibit kopi");
    expect(teks).toContain("Jumlah: 12");
    expect(teks).not.toContain("Catatan");
  });

  it("pendaftaran lomba membuka pesan WhatsApp berisi data peserta dan biaya", () => {
    const lomba = cariLomba("pasanggiri-jaipong") ?? cariLomba(baca("src/data/lomba.ts").match(/slug: "([^"]+)"/)![1]!)!;
    const isian = validasiPendaftar(lomba, {
      kategoriId: lomba.kategori[0]!.id, namaLengkap: "Neng Uji", usia: "12", alamat: "Jl. Cimanuk No. 1 Garut", asal: "", kontak: "085712345678",
    });
    expect(isian.ok).toBe(true);
    if (!isian.ok) return;
    const { pesan, url } = pesanDaftarLomba(lomba, isian.data, { gelombang: 1, biaya: 120000 });
    expect(url.startsWith("https://wa.me/6285724981356?text=")).toBe(true);
    expect(pesan).toContain("Neng Uji (12 tahun)");
    expect(pesan).toContain("120.000");
    expect(pesan).toContain("lampirkan di chat ini");
  });

  it("foto yearbook membuka pesan WhatsApp; nama kosong menjadi Teman sekelas", () => {
    const teks = decodeURIComponent(yearbookPhotoWaUrl("https://wa.me/6285724981356", " ", "Juara lomba").split("?text=")[1] ?? "");
    expect(teks).toContain("Nama: Teman sekelas");
    expect(teks).toContain("*Cerita singkat*\nJuara lomba");
  });

  it("tidak ada formulir yang menyimpan ke database atau mengunggah berkas", () => {
    for (const f of ["lomba.functions.ts", "donasi-bibit.functions.ts", "yearbook-photo.functions.ts"]) {
      expect(existsSync(resolve(process.cwd(), "src/lib", f))).toBe(false);
    }
    for (const f of [
      "src/components/community-application-form.tsx", "src/components/partnership-proposal-form.tsx",
      "src/components/yearbook-photo-upload.tsx", "src/pages/lomba.tsx", "src/pages/donasi-bibit.tsx",
    ]) {
      expect(baca(f)).not.toMatch(/supabase|useServerFn|type="file"/);
    }
  });
});
