<div align="center">

# NEXUS — Financial Intelligence

**Dashboard financeiro premium** · um *show project* de portfólio com foco em design e movimento.

Tema dark imersivo + light · glassmorphism · 3D sutil · gráficos animados · 100% responsivo.

### 🔗 [Ver a dashboard ao vivo →](https://rafagara7-hue.github.io/finance-dashboard/)

</div>

---

## ✨ Destaques

- **Loading cinematográfico** e transições de página suaves
- **Tema dark + light** com toggle animado (morphing)
- **Glassmorphism** com spotlight que segue o cursor, borda em gradiente e *cursor glow* global
- **3D sutil** (React Three Fiber) — orb com distorção, blindado por *error boundary* (degrada para fallback CSS)
- **Contadores animados**, **sparklines** que se desenham, **hover magnético** e **partículas** discretas
- **Sidebar animada** (colapsável, indicador ativo com *shared layout*), **busca animada**, **command palette (⌘K)** e **centro de notificações**
- **Gráficos** (Recharts): fluxo de caixa, faturamento mensal/diário, comparativo anual, meta vs realizado e categorias
- **Tabela de faturas** (TanStack Table) com busca, filtro de status, ordenação e paginação
- Clientes, pagamentos recentes, timeline e calendário financeiro
- Mobile-first (375 / 768 / 1280) e respeito a `prefers-reduced-motion`

> Todos os dados são **fictícios**, gerados de forma determinística para fins de demonstração.

## 🧱 Stack

`Next.js 15` · `React 19` · `TypeScript` · `TailwindCSS` · `Framer Motion` · `GSAP` · `React Three Fiber` · `Recharts` · `TanStack Table` · `Zustand` · `Radix UI` · `Lucide`

## 🚀 Rodando localmente

```bash
npm install
npm run dev
# abra http://localhost:3000
```

Build de produção:

```bash
npm run build
npm run start
```

## 🗂️ Estrutura

```
src/
├── app/                 # rotas (App Router) + layout + template de transição
├── components/
│   ├── ui/              # primitivos (shadcn-style): button, dialog, tabs…
│   ├── fx/              # efeitos premium: glass-card, animated-number, particles, cursor-glow, orb 3D…
│   ├── shell/           # sidebar, topbar, busca, command palette, notificações
│   ├── dashboard/       # KPIs, gráficos, tabela, timeline, calendário, insights
│   └── brand/           # logo / marca NEXUS
├── data/                # dados fictícios determinísticos + formatters
├── store/               # estado de UI (Zustand)
├── hooks/               # hooks utilitários
└── lib/                 # utils, tipos, fontes
```

## 🎨 Identidade

**NEXUS** — *Financial Intelligence*. Valores: precisão · inteligência · controle · velocidade.
Accent esmeralda → teal. Vibe Linear × Stripe.

---

<div align="center">
<sub>Projeto de demonstração — dados e marca fictícios.</sub>
</div>
