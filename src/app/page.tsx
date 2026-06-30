"use client";

import * as React from "react";
import {
  Wallet,
  TrendingUp,
  Target,
  PieChart,
  Receipt,
  ArrowDownLeft,
  CalendarDays,
  History,
  Users,
  BarChart3,
  CalendarRange,
} from "lucide-react";
import { kpis, revenueByCategory, daily, goalMetaTotal, goalRealizadoTotal } from "@/data/finance";
import { Reveal } from "@/components/fx/reveal";
import { GlassCard } from "@/components/fx/glass-card";
import { HeroBanner } from "@/components/dashboard/hero-banner";
import { KpiGrid } from "@/components/dashboard/kpi-card";
import { ChartCard, SectionHeader } from "@/components/dashboard/shared";
import { CashFlowChart } from "@/components/dashboard/charts/cash-flow-chart";
import { RevenueChart, DailyRevenueChart } from "@/components/dashboard/charts/revenue-chart";
import { AnnualComparisonChart } from "@/components/dashboard/charts/annual-comparison-chart";
import { GoalGauge, GoalVsActualChart } from "@/components/dashboard/charts/goal-chart";
import { CategoryDonut } from "@/components/dashboard/charts/category-donut";
import { StatusSummary } from "@/components/dashboard/status-summary";
import { InvoicesTable } from "@/components/dashboard/invoices-table";
import { RecentPayments } from "@/components/dashboard/recent-payments";
import { ClientsList } from "@/components/dashboard/clients-list";
import { FinancialTimeline } from "@/components/dashboard/financial-timeline";
import { FinancialCalendar } from "@/components/dashboard/financial-calendar";
import { AiInsights, AiInsightsHeader } from "@/components/dashboard/ai-insights";
import { formatCompactBRL } from "@/lib/utils";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <HeroBanner />

      <KpiGrid kpis={kpis} />

      {/* Cash flow + Goal */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Reveal className="lg:col-span-2">
          <ChartCard
            title="Fluxo de caixa"
            subtitle="Entradas, saídas e saldo projetado · 12 meses"
            icon={Wallet}
          >
            <CashFlowChart />
          </ChartCard>
        </Reveal>
        <Reveal delay={0.05}>
          <GlassCard className="h-full p-5">
            <SectionHeader title="Meta vs Realizado" subtitle="Objetivo anual" icon={Target} />
            <GoalGauge />
            <div className="mt-2 grid grid-cols-2 gap-3 text-center">
              <div className="rounded-lg bg-secondary/40 p-2.5">
                <p className="text-[11px] text-muted-foreground">Meta</p>
                <p className="text-sm font-semibold tabular">{formatCompactBRL(goalMetaTotal)}</p>
              </div>
              <div className="rounded-lg bg-brand/10 p-2.5">
                <p className="text-[11px] text-muted-foreground">Realizado</p>
                <p className="text-sm font-semibold tabular text-brand">
                  {formatCompactBRL(goalRealizadoTotal)}
                </p>
              </div>
            </div>
          </GlassCard>
        </Reveal>
      </div>

      {/* Revenue + Category */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Reveal className="lg:col-span-2">
          <ChartCard
            title="Faturamento mensal"
            subtitle="Receita por mês com lucro sobreposto"
            icon={TrendingUp}
          >
            <RevenueChart />
          </ChartCard>
        </Reveal>
        <Reveal delay={0.05}>
          <ChartCard
            title="Receitas por categoria"
            subtitle="Distribuição da receita"
            icon={PieChart}
          >
            <CategoryDonut data={revenueByCategory} centerLabel="Receita total" />
          </ChartCard>
        </Reveal>
      </div>

      {/* Status */}
      <Reveal>
        <StatusSummary />
      </Reveal>

      {/* Invoices + Recent payments */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Reveal className="lg:col-span-2">
          <GlassCard className="p-5">
            <SectionHeader
              title="Tabela de faturas"
              subtitle="Cobranças, clientes e status"
              icon={Receipt}
            />
            <InvoicesTable />
          </GlassCard>
        </Reveal>
        <Reveal delay={0.05}>
          <GlassCard className="h-full p-5">
            <SectionHeader
              title="Pagamentos recentes"
              subtitle="Últimas entradas"
              icon={ArrowDownLeft}
            />
            <RecentPayments />
          </GlassCard>
        </Reveal>
      </div>

      {/* Annual + Daily */}
      <div className="grid gap-4 lg:grid-cols-2">
        <Reveal>
          <ChartCard
            title="Comparativo anual"
            subtitle="Receita 2024 · 2025 · 2026"
            icon={BarChart3}
          >
            <AnnualComparisonChart />
          </ChartCard>
        </Reveal>
        <Reveal delay={0.05}>
          <ChartCard
            title="Faturamento diário"
            subtitle="Últimos 30 dias vs meta"
            icon={CalendarRange}
          >
            <DailyRevenueChart data={daily} />
            <div className="mt-4">
              <p className="mb-2 text-xs font-medium text-muted-foreground">
                Meta vs realizado por mês
              </p>
              <GoalVsActualChart />
            </div>
          </ChartCard>
        </Reveal>
      </div>

      {/* Timeline + Calendar + Clients */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Reveal>
          <GlassCard className="h-full p-5">
            <SectionHeader title="Timeline financeira" subtitle="Movimentações recentes" icon={History} />
            <FinancialTimeline />
          </GlassCard>
        </Reveal>
        <Reveal delay={0.05}>
          <GlassCard className="h-full p-5">
            <SectionHeader title="Calendário financeiro" subtitle="Maio 2026" icon={CalendarDays} />
            <FinancialCalendar />
          </GlassCard>
        </Reveal>
        <Reveal delay={0.1}>
          <GlassCard className="h-full p-5">
            <SectionHeader title="Top clientes" subtitle="Por receita acumulada" icon={Users} />
            <ClientsList limit={6} />
          </GlassCard>
        </Reveal>
      </div>

      {/* AI insights */}
      <Reveal>
        <GlassCard className="p-5">
          <div className="mb-4">
            <AiInsightsHeader />
          </div>
          <AiInsights columns={2} />
        </GlassCard>
      </Reveal>
    </div>
  );
}
