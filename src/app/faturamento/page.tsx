import { TrendingUp, BarChart3, CalendarRange } from "lucide-react";
import { daily } from "@/data/finance";
import { Reveal } from "@/components/fx/reveal";
import { ChartCard } from "@/components/dashboard/shared";
import { RevenueChart, DailyRevenueChart } from "@/components/dashboard/charts/revenue-chart";
import { AnnualComparisonChart } from "@/components/dashboard/charts/annual-comparison-chart";
import { GoalVsActualChart } from "@/components/dashboard/charts/goal-chart";

export const metadata = { title: "Faturamento" };

export default function FaturamentoPage() {
  return (
    <div className="space-y-6">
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
          <ChartCard title="Meta vs realizado" subtitle="Por mês" icon={BarChart3}>
            <GoalVsActualChart />
          </ChartCard>
        </Reveal>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Reveal>
          <ChartCard title="Comparativo anual" subtitle="2024 · 2025 · 2026" icon={BarChart3}>
            <AnnualComparisonChart />
          </ChartCard>
        </Reveal>
        <Reveal delay={0.05}>
          <ChartCard title="Faturamento diário" subtitle="Últimos 30 dias vs meta" icon={CalendarRange}>
            <DailyRevenueChart data={daily} />
          </ChartCard>
        </Reveal>
      </div>
    </div>
  );
}
