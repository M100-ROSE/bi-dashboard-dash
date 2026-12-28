import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calcularKpis,
  ordenarPorMes,
  formatarPercentual,
  labelMes,
} from '../src/lib/metrics.ts';

const dados = [
  { id: 2, month: '2026-02', mrr: 11000, new_customers: 12, churned_customers: 2, active_customers: 200, ltv: 2000, cac: 400 },
  { id: 1, month: '2026-01', mrr: 10000, new_customers: 10, churned_customers: 1, active_customers: 180, ltv: 1900, cac: 420 },
];

test('ordenarPorMes ordena sem alterar o array original', () => {
  const copia = [...dados];
  const ordenado = ordenarPorMes(dados);
  assert.deepEqual(ordenado.map((d) => d.month), ['2026-01', '2026-02']);
  assert.deepEqual(dados, copia);
});

test('calcularKpis usa o mês mais recente e calcula crescimento e churn', () => {
  const kpis = calcularKpis(dados);
  assert.equal(kpis.mrr, 11000);
  assert.equal(kpis.mrrGrowth, 10);
  assert.equal(kpis.churnRate, 1);
  assert.equal(kpis.ltv, 2000);
  assert.equal(kpis.cac, 400);
  assert.equal(kpis.newCustomers, 12);
  assert.equal(kpis.activeCustomers, 200);
});

test('calcularKpis lida com lista vazia', () => {
  const kpis = calcularKpis([]);
  assert.equal(kpis.mrr, 0);
  assert.equal(kpis.mrrGrowth, 0);
  assert.equal(kpis.churnRate, 0);
});

test('calcularKpis com um único mês não calcula crescimento', () => {
  const kpis = calcularKpis([dados[1]]);
  assert.equal(kpis.mrr, 10000);
  assert.equal(kpis.mrrGrowth, 0);
});

test('formatarPercentual e labelMes', () => {
  assert.equal(formatarPercentual(1.5), '1.5%');
  assert.equal(labelMes('2026-08'), 'ago/26');
});
