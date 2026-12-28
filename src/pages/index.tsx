import { useEffect, useState } from 'react';
import { Layout } from '../components/Layout';
import { MetricCard } from '../components/cards/MetricCard';
import { MrrChart } from '../components/charts/MrrChart';
import { ClientesChart } from '../components/charts/ClientesChart';
import { carregarMetricas, type FonteDados } from '../lib/data';
import type { MonthlyMetric } from '../data/sampleData';
import {
  calcularKpis,
  formatarMoeda,
  formatarPercentual,
  ordenarPorMes,
} from '../lib/metrics';

export default function Home() {
  const [dados, setDados] = useState<MonthlyMetric[]>([]);
  const [fonte, setFonte] = useState<FonteDados>('exemplo');
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    let ativo = true;
    carregarMetricas()
      .then((resultado) => {
        if (!ativo) return;
        setDados(ordenarPorMes(resultado.dados));
        setFonte(resultado.fonte);
      })
      .finally(() => {
        if (ativo) setCarregando(false);
      });
    return () => {
      ativo = false;
    };
  }, []);

  if (carregando) {
    return (
      <Layout>
        <p>Carregando dados...</p>
      </Layout>
    );
  }

  const kpis = calcularKpis(dados);

  return (
    <Layout>
      <header className="cabecalho-pagina">
        <h1>Visão Geral</h1>
        <span className={`badge ${fonte === 'supabase' ? 'supabase' : ''}`}>
          Fonte: {fonte === 'supabase' ? 'Supabase' : 'dados de exemplo'}
        </span>
      </header>

      <section className="grid-kpis">
        <MetricCard
          title="MRR"
          value={formatarMoeda(kpis.mrr)}
          delta={`${kpis.mrrGrowth >= 0 ? '+' : ''}${formatarPercentual(
            kpis.mrrGrowth,
          )} vs mês anterior`}
          deltaPositivo={kpis.mrrGrowth >= 0}
        />
        <MetricCard
          title="Churn"
          value={formatarPercentual(kpis.churnRate)}
          delta={`${kpis.activeCustomers} clientes ativos`}
        />
        <MetricCard title="LTV" value={formatarMoeda(kpis.ltv)} />
        <MetricCard title="CAC" value={formatarMoeda(kpis.cac)} />
        <MetricCard
          title="Novos clientes"
          value={kpis.newCustomers}
          delta="no último mês"
        />
      </section>

      <section className="graficos">
        <div className="painel painel-largo">
          <h2>Receita Recorrente Mensal (MRR)</h2>
          <MrrChart data={dados} />
        </div>
        <div className="painel painel-largo">
          <h2>Novos clientes x Churn</h2>
          <ClientesChart data={dados} />
        </div>
      </section>
    </Layout>
  );
}
