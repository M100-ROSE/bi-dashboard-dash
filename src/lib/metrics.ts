import type { MonthlyMetric } from '../data/sampleData';

export interface Kpis {
  mrr: number;
  mrrGrowth: number;
  churnRate: number;
  ltv: number;
  cac: number;
  newCustomers: number;
  activeCustomers: number;
}

export function ordenarPorMes(dados: MonthlyMetric[]): MonthlyMetric[] {
  return [...dados].sort((a, b) => a.month.localeCompare(b.month));
}

export function calcularKpis(dados: MonthlyMetric[]): Kpis {
  if (!dados.length) {
    return {
      mrr: 0,
      mrrGrowth: 0,
      churnRate: 0,
      ltv: 0,
      cac: 0,
      newCustomers: 0,
      activeCustomers: 0,
    };
  }
  const ordenado = ordenarPorMes(dados);
  const atual = ordenado[ordenado.length - 1];
  const anterior = ordenado.length > 1 ? ordenado[ordenado.length - 2] : null;

  const mrrGrowth =
    anterior && anterior.mrr > 0
      ? ((atual.mrr - anterior.mrr) / anterior.mrr) * 100
      : 0;
  const churnRate =
    atual.active_customers > 0
      ? (atual.churned_customers / atual.active_customers) * 100
      : 0;

  return {
    mrr: atual.mrr,
    mrrGrowth,
    churnRate,
    ltv: atual.ltv,
    cac: atual.cac,
    newCustomers: atual.new_customers,
    activeCustomers: atual.active_customers,
  };
}

export function formatarMoeda(valor: number): string {
  return Number(valor || 0).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
  });
}

export function formatarPercentual(valor: number): string {
  return `${Number(valor || 0).toFixed(1)}%`;
}

export function labelMes(month: string): string {
  const meses = [
    'jan', 'fev', 'mar', 'abr', 'mai', 'jun',
    'jul', 'ago', 'set', 'out', 'nov', 'dez',
  ];
  const [ano, mes] = month.split('-');
  const indice = Number(mes) - 1;
  const nome = meses[indice] ?? mes;
  return `${nome}/${String(ano).slice(2)}`;
}
