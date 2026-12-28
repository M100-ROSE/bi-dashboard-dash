import { useEffect, useState, type FormEvent } from 'react';
import { Layout } from '../components/Layout';
import { supabaseConfigurado, supabaseUrl } from '../lib/supabase';

const CHAVE_NOME = 'bi-dashboard-nome';

export default function Settings() {
  const [nome, setNome] = useState('');
  const [salvo, setSalvo] = useState(false);

  useEffect(() => {
    const valor = window.localStorage.getItem(CHAVE_NOME);
    if (valor) setNome(valor);
  }, []);

  function salvar(e: FormEvent) {
    e.preventDefault();
    window.localStorage.setItem(CHAVE_NOME, nome.trim());
    setSalvo(true);
  }

  let hostSupabase = '';
  try {
    hostSupabase = supabaseUrl ? new URL(supabaseUrl).host : '';
  } catch {
    hostSupabase = supabaseUrl;
  }

  return (
    <Layout>
      <header className="cabecalho-pagina">
        <h1>Configurações</h1>
      </header>

      <section className="painel" style={{ marginBottom: 20 }}>
        <h2>Fonte de dados</h2>
        <p className={supabaseConfigurado ? '' : 'aviso'}>
          {supabaseConfigurado
            ? `Supabase configurado (${hostSupabase}). O painel consulta a tabela "metrics".`
            : 'Supabase não configurado. O painel está usando os dados de exemplo locais.'}
        </p>
        <p className="aviso">
          Para conectar ao Supabase, defina NEXT_PUBLIC_SUPABASE_URL e
          NEXT_PUBLIC_SUPABASE_ANON_KEY no arquivo .env (veja .env.example) e
          execute o SQL de supabase/seed.sql no seu projeto.
        </p>
      </section>

      <section className="painel">
        <h2>Preferências do painel</h2>
        <form className="form-config" onSubmit={salvar}>
          <input
            type="text"
            placeholder="Nome da empresa exibido no painel"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />
          <button type="submit">Salvar</button>
        </form>
        {salvo && <p className="aviso">Preferência salva localmente.</p>}
      </section>
    </Layout>
  );
}
