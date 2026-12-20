import React from 'react';

interface MetricCardProps {
  title: string;
  value: string | number;
  delta?: string;
}

export const MetricCard: React.FC<MetricCardProps> = ({ title, value, delta }) => {
  return (
    <div style={{ padding: '16px', border: '1px solid #ddd', borderRadius: '8px' }}>
      <h3>{title}</h3>
      <p>{value}</p>
      {delta && <small>{delta}</small>}
    </div>
  );
};
