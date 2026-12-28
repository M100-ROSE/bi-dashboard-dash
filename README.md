# Dashboard BI para Startups

Painel de negócios para startups com KPIs de aquisição, churn, LTV, CAC e receita recorrente (MRR), gráficos, página de relatórios e configurações.

## Stack

- Next.js (React, TypeScript, Pages Router)
- Chart.js + react-chartjs-2 (gráficos)
- Supabase (`@supabase/supabase-js`) para dados opcionais
- Docker / Docker Compose

## Funcionalidades

- **Visão Geral (`/`)**: cards de MRR, churn, LTV, CAC e novos clientes + gráficos de MRR e clientes x churn
- **Relatórios (`/analytics`)**: gráficos de MRR, novos x churn, LTV x CAC e tabela mensal detalhada
- **Configurações (`/settings`)**: status da conexão Supabase, instruções e preferência local (nome do painel)
- Funciona imediatamente com **dados de exemplo** em `src/data/sampleData.ts`
- Se Supabase estiver configurado, busca os dados da tabela `public.metrics`; se falhar, usa os dados de exemplo

## Sobre o Prisma (avaliação)

O Prisma **não foi incluído**: o client do Supabase já fornece acesso direto à tabela/API REST com autenticação, sem precisar de schema, geração de client nem migrações. Como o painel apenas lê métricas, o Prisma adicionaria complexidade e um acesso server-side desnecessário. Ele só faria sentido se o projeto precisasse de consultas relacionais complexas/transações no servidor ou de um ORM próprio para PostgreSQL fora do Supabase.

## Como rodar

```bash
npm install
npm run dev
```

Acesse http://localhost:3000.

### Usando Supabase

1. Copie `.env.example` para `.env` e preencha:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://seu-projeto.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-chave-anon-publica
   ```
2. Rode `supabase/seed.sql` no SQL Editor do Supabase (cria a tabela `metrics` e insere os dados de exemplo).
3. Reinicie `npm run dev`.

Sem `.env`, o painel usa os dados de exemplo locais.

## Conteúdo do Supabase

`supabase/seed.sql` cria:

| Coluna | Tipo | Descrição |
|--------|------|-----------|
| month | text | mês no formato `AAAA-MM` |
| mrr | numeric | receita recorrente mensal |
| new_customers | integer | novos clientes |
| churned_customers | integer | clientes perdidos |
| active_customers | integer | clientes ativos |
| ltv | numeric | valor do cliente |
| cac | numeric | custo de aquisição |

## Testes e verificação

```bash
npm test          # testes das funções de métricas (node --test)
npm run typecheck # verificação de tipos TypeScript
npm run build     # build de produção
```

## Docker

```bash
docker compose up --build
```

O painel fica em http://localhost:3000. As variáveis `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY` podem ser passadas pelo ambiente (veja `docker-compose.yml`).

## Variáveis de ambiente

| Variável | Obrigatória | Descrição |
|----------|-------------|-----------|
| `NEXT_PUBLIC_SUPABASE_URL` | não | URL do projeto Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | não | Chave anon pública do Supabase |

Nenhuma chave real está no código.

## Estrutura

```
src/
  pages/
    _app.tsx
    index.tsx          # Visão geral
    analytics.tsx      # Relatórios
    settings.tsx       # Configurações
  components/
    Layout.tsx
    cards/MetricCard.tsx
    charts/            # MrrChart, ClientesChart, LtvCacChart
  lib/
    supabase.ts        # client via variáveis de ambiente
    data.ts            # Supabase com fallback para dados de exemplo
    metrics.ts         # cálculos de KPIs e formatação
  data/sampleData.ts   # dados de exemplo
  styles/globals.css
supabase/seed.sql
tests/metrics.test.mjs
Dockerfile
docker-compose.yml
```
