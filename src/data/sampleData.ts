export interface MonthlyMetric {
  id: number;
  month: string;
  mrr: number;
  new_customers: number;
  churned_customers: number;
  active_customers: number;
  ltv: number;
  cac: number;
}

export const sampleMetrics: MonthlyMetric[] = [
  { id: 1, month: '2026-01', mrr: 18200, new_customers: 42, churned_customers: 5, active_customers: 410, ltv: 2100, cac: 480 },
  { id: 2, month: '2026-02', mrr: 19800, new_customers: 48, churned_customers: 4, active_customers: 454, ltv: 2180, cac: 460 },
  { id: 3, month: '2026-03', mrr: 21450, new_customers: 51, churned_customers: 6, active_customers: 499, ltv: 2250, cac: 455 },
  { id: 4, month: '2026-04', mrr: 23100, new_customers: 55, churned_customers: 5, active_customers: 549, ltv: 2340, cac: 440 },
  { id: 5, month: '2026-05', mrr: 25000, new_customers: 58, churned_customers: 7, active_customers: 600, ltv: 2420, cac: 435 },
  { id: 6, month: '2026-06', mrr: 26800, new_customers: 53, churned_customers: 6, active_customers: 647, ltv: 2490, cac: 430 },
  { id: 7, month: '2026-07', mrr: 29100, new_customers: 61, churned_customers: 8, active_customers: 700, ltv: 2560, cac: 420 },
  { id: 8, month: '2026-08', mrr: 31500, new_customers: 64, churned_customers: 7, active_customers: 757, ltv: 2630, cac: 415 },
];
