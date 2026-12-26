import { computeTotals, lineTotal } from './estimates';

/**
 * The free HVAC estimate calculator on /for/hvac. Every dollar goes through
 * computeTotals/lineTotal like the real estimates do, so the public calculator
 * and the product can never disagree.
 */
export interface HvacCalcInput {
  laborHours: number;
  laborRate: number;
  /** What the contractor pays for equipment and materials. */
  materialsCost: number;
  /** Markup on that cost, percent. */
  markupPercent: number;
  /** Permit, disposal, crane… charged at cost. */
  otherCosts: number;
  taxPercent: number;
  depositPercent: number;
}

export interface HvacCalcResult {
  labor: number;
  materialsPrice: number;
  markupAmount: number;
  /** Margin on materials, percent. Always lower than the markup. */
  materialsMargin: number;
  other: number;
  subtotal: number;
  tax: number;
  total: number;
  deposit: number;
  balance: number;
}

const pos = (v: number) => (Number.isFinite(v) && v > 0 ? v : 0);

export function hvacEstimate(input: HvacCalcInput): HvacCalcResult {
  const hours = pos(input.laborHours);
  const rate = pos(input.laborRate);
  const cost = lineTotal(1, pos(input.materialsCost));
  const markupAmount = lineTotal(pos(input.markupPercent) / 100, cost);
  const other = lineTotal(1, pos(input.otherCosts));

  const lines = [
    { quantity: hours, unitPrice: rate },
    { quantity: 1, unitPrice: cost },
    { quantity: 1, unitPrice: markupAmount },
    { quantity: 1, unitPrice: other },
  ];
  const { total } = computeTotals(lines, pos(input.taxPercent));
  const deposit = lineTotal(Math.min(pos(input.depositPercent), 100) / 100, total);
  const t = computeTotals(lines, pos(input.taxPercent), deposit);
  const materialsPrice = computeTotals(lines.slice(1, 3), 0).total;

  return {
    labor: lineTotal(hours, rate),
    materialsPrice,
    markupAmount,
    materialsMargin: materialsPrice > 0 ? (markupAmount / materialsPrice) * 100 : 0,
    other,
    subtotal: t.subtotal,
    tax: t.taxAmount,
    total: t.total,
    deposit: t.depositDue,
    balance: t.balanceDue,
  };
}
