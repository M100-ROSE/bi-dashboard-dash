# Dashboard BI para Startups

Painel de negócios interativo para startups: KPIs de aquisição, churn, LTV e receita recorrente.

## Stack
- Next.js (React, TypeScript)
- Chart.js (visualizações)
- Supabase (banco de dados e autenticação)
- Docker (containerização)
- Prisma (ORM para PostgreSQL)

## Estrutura
```
src/
├── pages/
│   ├── index.tsx            # Visão geral
│   ├── analytics.tsx        # Relatórios detalhados
│   └── settings.tsx         # Configurações
├── components/
│   ├── cards/               # Cards de métricas
│   └── charts/              # Gráficos customizados
└── lib/
    └── supabase.ts
```

## Como rodar
```bash
npm install
npm run dev
```

O painel estará disponível em `http://localhost:3000`.

## Licença
MIT