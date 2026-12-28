import { Line } from 'react-chartjs-2';
import './setup';
import type { MonthlyMetric } from '../../data/sampleData';
import { formatarMoeda, labelMes } from '../../lib/metrics';

export function LtvCacChart({ data }: { data: MonthlyMetric[] }) {
  const chartData = {
    labels: data.map((d) => labelMes(d.month)),
    datasets: [
      {
        label: 'LTV',
        data: data.map((d) => d.ltv),
        borderColor: '#818cf8',
        tension: 0.3,
      },
      {
        label: 'CAC',
        data: data.map((d) => d.cac),
        borderColor: '#fb923c',
        tension: 0.3,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: 'bottom' as const },
      tooltip: {
        callbacks: {
          label: (ctx: { dataset: { label?: string }; parsed: { y: number } }) =>
            `${ctx.dataset.label}: ${formatarMoeda(ctx.parsed.y)}`,
        },
      },
    },
    scales: {
      y: {
        ticks: {
          callback: (value: string | number) => formatarMoeda(Number(value)),
        },
      },
    },
  };

  return <Line data={chartData} options={options as never} />;
}
