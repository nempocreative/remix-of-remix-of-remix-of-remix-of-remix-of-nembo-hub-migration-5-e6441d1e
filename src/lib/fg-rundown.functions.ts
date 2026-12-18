import { createServerFn } from "@tanstack/react-start";
import { mintaRundownSchema, rapikanMintaRundown, validasiMintaRundown } from "@/data/family-gathering-rundown";
import { susunRundownFg, type HasilRundownFg } from "./fg-rundown.server";

/** Menyusun rekomendasi rundown Family Gathering dari pilihan pengunjung; selalu mengembalikan rundown, tidak ada yang disimpan. */
export const rundownFamilyGathering = createServerFn({ method: "POST" })
  .inputValidator((d) => {
    const v = rapikanMintaRundown(mintaRundownSchema.parse(d));
    const err = validasiMintaRundown(v);
    if (err) throw new Error(err);
    return v;
  })
  .handler(async ({ data }): Promise<HasilRundownFg> => susunRundownFg(data));
