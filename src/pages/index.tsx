import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { initSupabase } from '../lib/supabase';

const QUERY_KEY = 'items';

export default function Home() {
  const [data, setData] = useState<any[]>([]);

  useQuery(['items'], async () => {
    // Placeholder: em produção usaria supabase query
    const res = await initSupabase?.getItems();
    return res.data;
  }, []);

  if (data.length === 0) {
    return <p>Nenhum dado disponível.</p>;
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1>Dashboard BI para Startups</h1>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {data.map((item: any) => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
    </div>
  );
}
