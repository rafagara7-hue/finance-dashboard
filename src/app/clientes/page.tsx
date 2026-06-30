import { Users, PieChart } from "lucide-react";
import { revenueByCategory } from "@/data/finance";
import { Reveal } from "@/components/fx/reveal";
import { GlassCard } from "@/components/fx/glass-card";
import { ChartCard, SectionHeader } from "@/components/dashboard/shared";
import { ClientsList } from "@/components/dashboard/clients-list";
import { CategoryDonut } from "@/components/dashboard/charts/category-donut";

export const metadata = { title: "Clientes" };

export default function ClientesPage() {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <Reveal className="lg:col-span-2">
        <GlassCard className="h-full p-5">
          <SectionHeader
            title="Carteira de clientes"
            subtitle="Receita acumulada e tendência por conta"
            icon={Users}
          />
          <ClientsList />
        </GlassCard>
      </Reveal>
      <Reveal delay={0.05}>
        <ChartCard
          title="Receita por segmento"
          subtitle="Distribuição da carteira"
          icon={PieChart}
        >
          <CategoryDonut data={revenueByCategory} centerLabel="Receita total" />
        </ChartCard>
      </Reveal>
    </div>
  );
}
