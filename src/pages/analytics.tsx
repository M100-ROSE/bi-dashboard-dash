import { useEffect, useState } from 'react';
import { Layout } from '../components/Layout';
import { MrrChart } from '../components/charts/MrrChart';
import { ClientesChart } from '../components/charts/ClientesChart';
import { LtvCacChart } from '../components/charts/LtvCacChart';
import { carregarMetricas, type FonteDados } from '../lib/data';
import type { MonthlyMetric } from '../data/sampleData';
import { formatarMoeda, labelMes, ordenarPorMes } from '../lib/metrics';

export default function Analytics() {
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
        <p>Carregando relatórios...</p>
      </Layout>
    );
  }

  return (
    <Layout>
      <header className="cabecalho-pagina">
        <h1>Relatórios</h1>
        <span className={`badge ${fonte === 'supabase' ? 'supabase' : ''}`}>
          Fonte: {fonte === 'supabase' ? 'Supabase' : 'dados de exemplo'}
        </span>
      </header>

      <section className="graficos">
        <div className="painel painel-largo">
          <h2>MRR por mês</h2>
          <MrrChart data={dados} />
        </div>
        <div className="painel">
          <h2>Novos clientes x Churn</h2>
          <ClientesChart data={dados} />
        </div>
        <div className="painel">
          <h2>LTV x CAC</h2>
          <LtvCacChart data={dados} />
        </div>
      </section>

      <section className="painel">
        <h2>Detalhamento mensal</h2>
        <table className="tabela">
          <thead>
            <tr>
              <th>Mês</th>
              <th>MRR</th>
              <th>Novos</th>
              <th>Churn</th>
              <th>Ativos</th>
              <th>LTV</th>
              <th>CAC</th>
            </tr>
          </thead>
          <tbody>
            {dados.map((linha) => (
              <tr key={linha.id}>
                <td>{labelMes(linha.month)}</td>
                <td>{formatarMoeda(linha.mrr)}</td>
                <td>{linha.new_customers}</td>
                <td>{linha.churned_customers}</td>
                <td>{linha.active_customers}</td>
                <td>{formatarMoeda(linha.ltv)}</td>
                <td>{formatarMoeda(linha.cac)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </Layout>
  );
}
