import { Line } from 'react-chartjs-2';
import './setup';
import type { MonthlyMetric } from '../../data/sampleData';
import { formatarMoeda, labelMes } from '../../lib/metrics';

export function MrrChart({ data }: { data: MonthlyMetric[] }) {
  const chartData = {
    labels: data.map((d) => labelMes(d.month)),
    datasets: [
      {
        label: 'MRR',
        data: data.map((d) => d.mrr),
        borderColor: '#818cf8',
        backgroundColor: 'rgba(129, 140, 248, 0.18)',
        fill: true,
        tension: 0.3,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (ctx: { parsed: { y: number } }) =>
            `MRR: ${formatarMoeda(ctx.parsed.y)}`,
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
