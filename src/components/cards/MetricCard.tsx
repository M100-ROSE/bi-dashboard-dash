import React from 'react';

interface MetricCardProps {
  title: string;
  value: string | number;
  delta?: string;
  deltaPositivo?: boolean;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  delta,
  deltaPositivo,
}) => {
  return (
    <div className="metric-card">
      <h3>{title}</h3>
      <p className="valor">{value}</p>
      {delta && (
        <small
          className={`delta ${
            deltaPositivo === undefined
              ? ''
              : deltaPositivo
                ? 'positivo'
                : 'negativo'
          }`}
        >
          {delta}
        </small>
      )}
    </div>
  );
};
