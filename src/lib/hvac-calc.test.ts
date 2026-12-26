import { describe, expect, it } from 'vitest';

import { hvacEstimate } from './hvac-calc';

const base = {
  laborHours: 8,
  laborRate: 110,
  materialsCost: 2435,
  markupPercent: 35,
  otherCosts: 120,
  taxPercent: 0,
  depositPercent: 30,
};

describe('hvacEstimate', () => {
  it('adds labor, marked-up materials and other costs', () => {
    const r = hvacEstimate(base);
    expect(r.labor).toBe(880);
    expect(r.markupAmount).toBe(852.25);
    expect(r.materialsPrice).toBe(3287.25);
    expect(r.total).toBe(4287.25);
    expect(r.deposit).toBe(1286.18);
    expect(r.balance).toBe(3001.07);
    expect(r.deposit + r.balance).toBeCloseTo(r.total, 2);
  });

  it('reports margin, which is lower than the markup', () => {
    expect(hvacEstimate({ ...base, markupPercent: 50 }).materialsMargin).toBeCloseTo(33.33, 1);
    expect(hvacEstimate({ ...base, markupPercent: 100 }).materialsMargin).toBeCloseTo(50, 5);
  });

  it('applies tax to the whole subtotal', () => {
    const r = hvacEstimate({ ...base, markupPercent: 0, otherCosts: 0, taxPercent: 10 });
    expect(r.subtotal).toBe(3315);
    expect(r.tax).toBe(331.5);
    expect(r.total).toBe(3646.5);
  });

  it('treats blanks, negatives and silly deposits as safe values', () => {
    const r = hvacEstimate({ ...base, laborHours: NaN, materialsCost: -5, otherCosts: 0, depositPercent: 500 });
    expect(r.total).toBe(0);
    expect(r.materialsMargin).toBe(0);
    expect(hvacEstimate({ ...base, depositPercent: 500 }).balance).toBe(0);
  });
});
