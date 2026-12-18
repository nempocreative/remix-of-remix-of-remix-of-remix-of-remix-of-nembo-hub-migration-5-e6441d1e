import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolveClientPlan } from './client-plan-recovery.server';

describe('bundled client offer', () => {
  it('opens the approved hotel totals with the right code', () => {
    const result = resolveClientPlan('171819');
    expect(result.clientPackage?.options?.map(option => option.total)).toEqual([276005750, 317275858, 438667500]);
    expect(result.plan?.payment?.dpPercent).toBe(50);
    expect(result.plan?.payment?.balanceDue).toBe('H-3 acara');
    expect(result.plan?.bonus?.find(bonus => bonus.id === 'merchandise-garut')?.packagesPerPerson).toBe(1);
  });
  it('never opens the offer for a wrong code', () => {
    expect(resolveClientPlan('wrong')).toEqual({ plan: null, clientPackage: null });
  });
  it('isolates the bundled offer from changes to an earlier response', () => {
    const first = resolveClientPlan('171819');
    if (!first.clientPackage) throw new Error('Expected offer');
    first.clientPackage.total = 0;
    expect(resolveClientPlan('171819').clientPackage?.total).toBe(276005750);
  });
  it('does not read client offers from the database', () => {
    const source = readFileSync('src/lib/travel-plan.functions.ts', 'utf8');
    expect(source).not.toMatch(/team_client_packages|open_team_client_package/);
  });
});
