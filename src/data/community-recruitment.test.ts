import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { applicationWaUrl, buildApplicationMessage, careerLevels, careerNote, certificateMinimumActiveMonths, interestOptions, originOptions, originLabels, closedRegions, openRegions, regionOptions, socialPlatforms, normalizeSocialHandle } from "./community-recruitment";
import { NEMPO_WA_URL } from "../lib/contact";

const sample = {
  full_name: "Asep Sunandar",
  email: "asep@example.com",
  whatsapp: "085724981356",
  interest: "Videografer dan Fotographer",
  origin_type: "Kuliah",
  origin_name: "Universitas Garut",
  reason: "Suka motret acara kampus",
};

describe("formulir recruitment", () => {
  it("mensyaratkan minimal enam bulan aktif untuk sertifikat", () => {
    expect(certificateMinimumActiveMonths).toBe(6);
  });

  it("menyediakan jenjang karir yang dimulai setelah enam bulan", () => {
    expect(careerLevels.map((level) => level.step)).toEqual([1, 2, 3, 4]);
    expect(careerLevels[0]?.title).toBe("Anggota");
    expect(careerLevels[1]?.timing).toBe(`Setelah ${certificateMinimumActiveMonths} bulan`);
  });

  it("setiap jenjang punya nama, waktu, penjelasan, dan warna aksen yang terisi", () => {
    for (const level of careerLevels) {
      expect(level.title.trim().length).toBeGreaterThan(0);
      expect(level.timing.trim().length).toBeGreaterThan(0);
      expect(level.detail.trim().length).toBeGreaterThan(0);
      expect(level.accent).toMatch(/^#[0-9a-f]{6}$/i);
    }
    expect(careerNote).toContain("keaktifan");
  });

  it("memetakan kategori pendaftar SMK, Kuliah, dan Fresh graduate ke nilai arsip yang tetap kompatibel", () => {
    expect(originOptions.map((value) => originLabels[value])).toEqual(["SMK", "Kuliah", "Fresh graduate"]);
  });
  it("hanya membuka Bandung, Garut, Tasikmalaya, dan Bogor untuk dipilih", () => {
    expect([...openRegions]).toEqual(["Bandung", "Garut", "Tasikmalaya", "Bogor"]);
    expect(regionOptions.slice(0, openRegions.length)).toEqual([...openRegions]);
  });

  it("wilayah Jawa Barat lain tetap tampil sebagai belum dibuka, tanpa ganda", () => {
    expect(closedRegions).toHaveLength(16);
    expect(new Set(regionOptions).size).toBe(20);
    for (const open of openRegions) expect(closedRegions.some((r) => r.includes(open))).toBe(false);
    expect(regionOptions.filter((r) => r.includes("Bandung"))).toEqual(["Bandung"]);
  });

  it.each([...openRegions])("meneruskan wilayah %s ke pesan pendaftaran WhatsApp", (region) => {
    const url = new URL(applicationWaUrl({ ...sample, region }));
    expect(url.searchParams.get("text")?.split("\n")).toContain(`Wilayah Nempo Community × Kala Muda: ${region}`);
  });

  it("pilihan minat persis seperti yang diminta", () => {
    expect([...interestOptions]).toEqual([
      "Designer",
      "Web Developer",
      "Content Creator",
      "Videografer dan Fotographer",
      "Marketing",
      "Public Relation",
      "Event Management",
    ]);
  });

  it("setiap minat punya kartu di halaman komunitas", () => {
    const src = readFileSync(resolve(process.cwd(), "src/pages/komunitas.tsx"), "utf8");
    for (const option of interestOptions) {
      expect(src.includes(`"${option}": {`) || src.includes(`${option}: {`)).toBe(true);
    }
  });

  it("pilihan asal persis: Sekolah, Kuliah, Umum", () => {
    expect([...originOptions]).toEqual(["Sekolah", "Kuliah", "Umum"]);
  });

  it("pesan WhatsApp memuat semua isian", () => {
    const msg = buildApplicationMessage(sample);
    expect(msg).toContain("Asep Sunandar");
    expect(msg).toContain("085724981356");
    expect(msg).toContain("asep@example.com");
    expect(msg).toContain("Asal: Kuliah — Universitas Garut");
    expect(msg).toContain("Minat: Videografer dan Fotographer");
    expect(msg).toContain("*Cerita singkat*\nSuka motret acara kampus");
  });

  it("pesan WhatsApp tersusun per bagian: judul, data diri, pilihan, cerita", () => {
    const lines = buildApplicationMessage({ ...sample, region: "Garut", hobby: "Musik" }).split("\n");
    expect(lines[0]).toBe("*PENDAFTARAN NEMPO COMMUNITY × KALA MUDA*");
    const at = (text: string) => lines.findIndex((line) => line.startsWith(text));
    const order = ["*Data diri*", "Nama:", "WhatsApp:", "Email:", "*Pilihan*", "Wilayah Nempo Community × Kala Muda:", "Asal:", "Minat:", "Hobi:", "*Cerita singkat*"].map(at);
    expect(order.every((index) => index >= 0)).toBe(true);
    expect(order).toEqual([...order].sort((x, y) => x - y));
    for (const heading of ["*Data diri*", "*Pilihan*", "*Cerita singkat*"]) {
      expect(lines[lines.indexOf(heading) - 1]).toBe("");
    }
  });

  it("fresh graduate tanpa nama asal tidak menambah tanda pisah", () => {
    const msg = buildApplicationMessage({ ...sample, origin_type: "Umum", origin_name: undefined });
    expect(msg).toContain("Asal: Fresh graduate");
    expect(msg).not.toContain("Asal: Fresh graduate —");
  });

  it("tanpa cerita opsional, pesan tidak menambah baris cerita", () => {
    const msg = buildApplicationMessage({ ...sample, reason: undefined });
    expect(msg).not.toContain("Cerita");
  });

  it("tautan menuju WhatsApp resmi Nempo dengan pesan terisi", () => {
    const url = applicationWaUrl(sample);
    expect(url.startsWith(`${NEMPO_WA_URL}?text=`)).toBe(true);
    const decoded = decodeURIComponent(url);
    expect(decoded).toContain("Halo Nempo!");
    expect(decoded).toContain("Nama: Asep Sunandar");
    expect(decoded).toContain("Minat: Videografer dan Fotographer");
  });

  it("halaman recruitment tidak memakai ikon bintang", () => {
    const src = readFileSync(resolve(process.cwd(), "src/pages/recruitment.tsx"), "utf8");
    expect(src).not.toMatch(/\bSparkles\b/);
    expect(src).not.toMatch(/\bStar\b/);
    expect(src).not.toMatch(/lucide-(star|sparkles)/);
  });

  it("tombol kirim formulir mengarah ke WhatsApp", () => {
    const src = readFileSync(
      resolve(process.cwd(), "src/components/community-application-form.tsx"),
      "utf8",
    );
    expect(src).toContain("applicationWaUrl");
    expect(src).toContain("window.open(");
    expect(src).toContain("Kirim pendaftaran ke WhatsApp");
  });
});

describe("nama akun media sosial pendaftar", () => {
  it("hanya menawarkan Instagram atau TikTok", () => {
    expect([...socialPlatforms]).toEqual(["Instagram", "TikTok"]);
  });

  it.each([...socialPlatforms])("menulis akun %s di pesan WhatsApp dengan satu @", (platform) => {
    const message = buildApplicationMessage({ ...sample, social_platform: platform, social_handle: " @@asep.motret " });
    expect(message).toContain(`${platform}: @asep.motret`);
  });

  it("membuang spasi dan @ di depan nama akun", () => {
    expect(normalizeSocialHandle(" @asep motret ")).toBe("asepmotret");
  });

  it("tidak menulis baris medsos kalau nama akun kosong", () => {
    const message = buildApplicationMessage({ ...sample, social_platform: "TikTok", social_handle: " @ " });
    expect(message).not.toContain("TikTok:");
    expect(message).not.toContain("Instagram:");
  });
});
