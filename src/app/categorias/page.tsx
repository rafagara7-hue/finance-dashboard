import { PieChart, Receipt } from "lucide-react";
import { revenueByCategory, expenseByCategory } from "@/data/finance";
import { Reveal } from "@/components/fx/reveal";
import { ChartCard } from "@/components/dashboard/shared";
import { CategoryDonut } from "@/components/dashboard/charts/category-donut";

export const metadata = { title: "Categorias" };

export default function CategoriasPage() {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Reveal>
        <ChartCard
          title="Receitas por categoria"
          subtitle="De onde vem o faturamento"
          icon={PieChart}
        >
          <CategoryDonut data={revenueByCategory} centerLabel="Receita total" />
        </ChartCard>
      </Reveal>
      <Reveal delay={0.05}>
        <ChartCard
          title="Despesas por categoria"
          subtitle="Para onde vai o capital"
          icon={Receipt}
        >
          <CategoryDonut data={expenseByCategory} centerLabel="Despesa total" />
        </ChartCard>
      </Reveal>
    </div>
  );
}
