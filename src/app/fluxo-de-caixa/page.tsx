import { Wallet, History, ArrowDownLeft } from "lucide-react";
import { Reveal } from "@/components/fx/reveal";
import { GlassCard } from "@/components/fx/glass-card";
import { ChartCard, SectionHeader } from "@/components/dashboard/shared";
import { CashFlowChart } from "@/components/dashboard/charts/cash-flow-chart";
import { StatusSummary } from "@/components/dashboard/status-summary";
import { FinancialTimeline } from "@/components/dashboard/financial-timeline";
import { RecentPayments } from "@/components/dashboard/recent-payments";

export const metadata = { title: "Fluxo de caixa" };

export default function FluxoPage() {
  return (
    <div className="space-y-6">
      <Reveal>
        <ChartCard
          title="Fluxo de caixa"
          subtitle="Entradas, saídas e saldo projetado · 12 meses"
          icon={Wallet}
        >
          <CashFlowChart />
        </ChartCard>
      </Reveal>
      <Reveal delay={0.05}>
        <StatusSummary />
      </Reveal>
      <div className="grid gap-4 lg:grid-cols-2">
        <Reveal>
          <GlassCard className="h-full p-5">
            <SectionHeader title="Timeline financeira" subtitle="Movimentações recentes" icon={History} />
            <FinancialTimeline />
          </GlassCard>
        </Reveal>
        <Reveal delay={0.05}>
          <GlassCard className="h-full p-5">
            <SectionHeader title="Pagamentos recentes" subtitle="Últimas entradas" icon={ArrowDownLeft} />
            <RecentPayments />
          </GlassCard>
        </Reveal>
      </div>
    </div>
  );
}
