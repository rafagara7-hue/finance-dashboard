import { CalendarDays, History } from "lucide-react";
import { Reveal } from "@/components/fx/reveal";
import { GlassCard } from "@/components/fx/glass-card";
import { SectionHeader } from "@/components/dashboard/shared";
import { FinancialCalendar } from "@/components/dashboard/financial-calendar";
import { FinancialTimeline } from "@/components/dashboard/financial-timeline";

export const metadata = { title: "Calendário" };

export default function CalendarioPage() {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <Reveal className="lg:col-span-2">
        <GlassCard className="h-full p-5">
          <SectionHeader title="Calendário financeiro" subtitle="Maio 2026" icon={CalendarDays} />
          <FinancialCalendar />
        </GlassCard>
      </Reveal>
      <Reveal delay={0.05}>
        <GlassCard className="h-full p-5">
          <SectionHeader title="Agenda recente" subtitle="Movimentações" icon={History} />
          <FinancialTimeline />
        </GlassCard>
      </Reveal>
    </div>
  );
}
