import { supabase } from './supabase';
import { sampleMetrics, type MonthlyMetric } from '../data/sampleData';

export type FonteDados = 'supabase' | 'exemplo';

export interface ResultadoMetricas {
  dados: MonthlyMetric[];
  fonte: FonteDados;
}

export async function carregarMetricas(): Promise<ResultadoMetricas> {
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('metrics')
        .select('*')
        .order('month', { ascending: true });

      if (!error && data && data.length > 0) {
        return { dados: data as MonthlyMetric[], fonte: 'supabase' };
      }
    } catch {
      // Falha ao consultar o Supabase: usa os dados de exemplo.
    }
  }
  return { dados: sampleMetrics, fonte: 'exemplo' };
}
