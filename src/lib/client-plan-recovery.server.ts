import type { ClientPackage } from './client-package';
import { clientHotelRecovery } from './client-hotel-recovery.server';
import { findTravelPlan } from './travel-plan-access.server';

/** Client offers are bundled with the site and opened by access code only; nothing is read from the database. */
export function resolveClientPlan(code: string): { plan: ReturnType<typeof findTravelPlan>; clientPackage: ClientPackage | null } {
  const plan = findTravelPlan(code);
  return {
    plan: plan ? structuredClone(plan) : null,
    clientPackage: plan ? structuredClone(clientHotelRecovery) : null,
  };
}
