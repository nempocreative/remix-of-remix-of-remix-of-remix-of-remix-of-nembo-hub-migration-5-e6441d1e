import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

/** Returns a client travel plan only when its access code matches, so plans and prices never ship to browsers. */
export const openTravelPlan = createServerFn({ method: "POST" })
  .inputValidator((data: { code: string }) => z.object({ code: z.string().max(40) }).parse(data))
  .handler(async ({ data }) => {
    const { resolveClientPlan } = await import('./client-plan-recovery.server');
    const result = resolveClientPlan(data.code);
    if (!result.plan && !result.clientPackage) await new Promise(r => setTimeout(r, 500));
    return result;
  });
