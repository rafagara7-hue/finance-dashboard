import { Receipt } from "lucide-react";
import { Reveal } from "@/components/fx/reveal";
import { GlassCard } from "@/components/fx/glass-card";
import { SectionHeader } from "@/components/dashboard/shared";
import { StatusSummary } from "@/components/dashboard/status-summary";
import { InvoicesTable } from "@/components/dashboard/invoices-table";

export const metadata = { title: "Faturas" };

export default function FaturasPage() {
  return (
    <div className="space-y-6">
      <Reveal>
        <StatusSummary />
      </Reveal>
      <Reveal delay={0.05}>
        <GlassCard className="p-5">
          <SectionHeader
            title="Todas as faturas"
            subtitle="Filtre por status, busque e ordene"
            icon={Receipt}
          />
          <InvoicesTable />
        </GlassCard>
      </Reveal>
    </div>
  );
}
