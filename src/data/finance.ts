import { monthLabel } from "@/lib/utils";
import {
  AnnualPoint,
  CashflowPoint,
  CategorySlice,
  DayPoint,
  GoalPoint,
  Kpi,
  MonthPoint,
} from "@/lib/types";
import { buildSeries, mulberry32 } from "./seed";

const rng = mulberry32(2026);

/* ----------------------------- Monthly core ----------------------------- */

const receitaSeries = buildSeries(12, {
  base: 1_850_000,
  growth: 0.032,
  wave: 0.14,
  noise: 0.05,
  seed: 11,
});

export const monthly: MonthPoint[] = receitaSeries.map((receita, i) => {
  const custoRate = 0.4 + rng() * 0.07;
  const despesaRate = 0.18 + rng() * 0.05;
  const custo = Math.round(receita * custoRate);
  const despesa = Math.round(receita * despesaRate);
  return {
    month: monthLabel(i),
    receita,
    custo,
    despesa,
    lucro: receita - custo - despesa,
  };
});

const sum = (arr: number[]) => arr.reduce((a, b) => a + b, 0);

const totalReceita = sum(monthly.map((m) => m.receita));
const totalCusto = sum(monthly.map((m) => m.custo));
const totalDespesa = sum(monthly.map((m) => m.despesa));
const totalLucroLiquido = totalReceita - totalCusto - totalDespesa;
const totalLucroBruto = totalReceita - totalCusto;

const last = monthly[monthly.length - 1];
const prev = monthly[monthly.length - 2];
const pct = (a: number, b: number) => +(((a - b) / b) * 100).toFixed(1);

/* -------------------------------- KPIs ---------------------------------- */

export const kpis: Kpi[] = [
  {
    id: "receita",
    label: "Receita Total",
    value: totalReceita,
    deltaPct: pct(last.receita, prev.receita),
    trend: "up",
    goodWhenUp: true,
    spark: monthly.map((m) => m.receita),
    prefixCurrency: true,
    accent: "revenue",
    hint: "Acumulado dos últimos 12 meses",
  },
  {
    id: "lucro-bruto",
    label: "Lucro Bruto",
    value: totalLucroBruto,
    deltaPct: pct(last.receita - last.custo, prev.receita - prev.custo),
    trend: "up",
    goodWhenUp: true,
    spark: monthly.map((m) => m.receita - m.custo),
    prefixCurrency: true,
    accent: "profit",
    hint: "Receita menos custos diretos",
  },
  {
    id: "lucro-liquido",
    label: "Lucro Líquido",
    value: totalLucroLiquido,
    deltaPct: pct(last.lucro, prev.lucro),
    trend: "up",
    goodWhenUp: true,
    spark: monthly.map((m) => m.lucro),
    prefixCurrency: true,
    accent: "profit",
    hint: "Resultado final após despesas",
  },
  {
    id: "custos",
    label: "Custos",
    value: totalCusto,
    deltaPct: pct(last.custo, prev.custo),
    trend: "up",
    goodWhenUp: false,
    spark: monthly.map((m) => m.custo),
    prefixCurrency: true,
    accent: "cost",
    hint: "Custos diretos de operação",
  },
  {
    id: "despesas",
    label: "Despesas",
    value: totalDespesa,
    deltaPct: pct(last.despesa, prev.despesa),
    trend: "down",
    goodWhenUp: false,
    spark: monthly.map((m) => m.despesa),
    prefixCurrency: true,
    accent: "expense",
    hint: "Despesas administrativas e gerais",
  },
  {
    id: "margem",
    label: "Margem Líquida",
    value: +((totalLucroLiquido / totalReceita) * 100).toFixed(1),
    deltaPct: 2.4,
    trend: "up",
    goodWhenUp: true,
    spark: monthly.map((m) => +((m.lucro / m.receita) * 100).toFixed(1)),
    suffix: "%",
    accent: "cashflow",
    hint: "Lucro líquido sobre receita",
  },
];

/* ------------------------------- Cashflow ------------------------------- */

export const cashflow: CashflowPoint[] = monthly.map((m, i) => {
  const entrada = m.receita;
  const saida = m.custo + m.despesa;
  const saldoBase = 820_000;
  const saldo =
    saldoBase + sum(monthly.slice(0, i + 1).map((x) => x.lucro)) * 0.32;
  return {
    month: m.month,
    entrada,
    saida,
    saldo: Math.round(saldo),
  };
});

export const cashBalance = cashflow[cashflow.length - 1].saldo;

/* --------------------------- Daily billing ------------------------------ */

const dailySeries = buildSeries(30, {
  base: 82_000,
  growth: 0.01,
  wave: 0.22,
  noise: 0.16,
  seed: 23,
});

export const daily: DayPoint[] = dailySeries.map((faturamento, i) => ({
  date: String(i + 1).padStart(2, "0"),
  faturamento,
  meta: 84_000,
}));

/* ---------------------------- Annual compare ---------------------------- */

const a2024 = buildSeries(12, { base: 1_180_000, growth: 0.02, wave: 0.13, noise: 0.06, seed: 5 });
const a2025 = buildSeries(12, { base: 1_520_000, growth: 0.025, wave: 0.13, noise: 0.06, seed: 9 });

export const annual: AnnualPoint[] = monthly.map((m, i) => ({
  month: m.month,
  "2024": a2024[i],
  "2025": a2025[i],
  "2026": m.receita,
}));

/* --------------------------- Goal vs actual ----------------------------- */

export const goals: GoalPoint[] = monthly.map((m) => ({
  month: m.month,
  meta: Math.round(m.receita * (0.96 + rng() * 0.12)),
  realizado: m.receita,
}));

const metaYtd = sum(goals.map((g) => g.meta));
const realizadoYtd = sum(goals.map((g) => g.realizado));
export const goalProgress = +((realizadoYtd / metaYtd) * 100).toFixed(1);
export const goalMetaTotal = metaYtd;
export const goalRealizadoTotal = realizadoYtd;

/* ----------------------------- Categories ------------------------------- */

export const revenueByCategory: CategorySlice[] = [
  { name: "Consultoria", value: 8_420_000, color: "hsl(162 70% 50%)" },
  { name: "Plataforma SaaS", value: 6_180_000, color: "hsl(188 72% 48%)" },
  { name: "Licenças", value: 4_260_000, color: "hsl(215 85% 60%)" },
  { name: "Serviços", value: 3_140_000, color: "hsl(255 80% 66%)" },
  { name: "Suporte", value: 1_720_000, color: "hsl(38 92% 55%)" },
  { name: "Treinamento", value: 980_000, color: "hsl(350 80% 64%)" },
];

export const expenseByCategory: CategorySlice[] = [
  { name: "Folha de pagamento", value: 4_980_000, color: "hsl(215 85% 60%)" },
  { name: "Infra / Cloud", value: 2_140_000, color: "hsl(188 72% 48%)" },
  { name: "Marketing", value: 1_760_000, color: "hsl(350 80% 64%)" },
  { name: "Operações", value: 1_320_000, color: "hsl(38 92% 55%)" },
  { name: "Impostos", value: 2_410_000, color: "hsl(255 80% 66%)" },
  { name: "Outros", value: 640_000, color: "hsl(162 70% 50%)" },
];
