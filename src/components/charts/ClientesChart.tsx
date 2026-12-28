import { Bar } from 'react-chartjs-2';
import './setup';
import type { MonthlyMetric } from '../../data/sampleData';
import { labelMes } from '../../lib/metrics';

export function ClientesChart({ data }: { data: MonthlyMetric[] }) {
  const chartData = {
    labels: data.map((d) => labelMes(d.month)),
    datasets: [
      {
        label: 'Novos clientes',
        data: data.map((d) => d.new_customers),
        backgroundColor: '#4ade80',
        borderRadius: 4,
      },
      {
        label: 'Churn',
        data: data.map((d) => d.churned_customers),
        backgroundColor: '#f87171',
        borderRadius: 4,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: { legend: { position: 'bottom' as const } },
    scales: { y: { beginAtZero: true } },
  };

  return <Bar data={chartData} options={options as never} />;
}
