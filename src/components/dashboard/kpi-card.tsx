"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  TrendingUp,
  Wallet,
  PiggyBank,
  ReceiptText,
  CreditCard,
  Percent,
  type LucideIcon,
} from "lucide-react";
import { Kpi } from "@/lib/types";
import { useChartColors } from "@/hooks/use-chart-colors";
import { AnimatedNumber } from "@/components/fx/animated-number";
import { Sparkline } from "@/components/fx/sparkline";
import { GlassCard } from "@/components/fx/glass-card";
import { DeltaBadge } from "./shared";
import { formatCompactBRL, cn } from "@/lib/utils";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const ICONS: Record<Kpi["accent"], LucideIcon> = {
  revenue: TrendingUp,
  profit: PiggyBank,
  cost: ReceiptText,
  expense: CreditCard,
  cashflow: Wallet,
};

function iconFor(kpi: Kpi): LucideIcon {
  if (kpi.id === "margem") return Percent;
  if (kpi.id === "lucro-bruto") return Wallet;
  return ICONS[kpi.accent];
}

export function KpiCard({ kpi, index }: { kpi: Kpi; index: number }) {
  const colors = useChartColors();
  const color = colors[kpi.accent];
  const Icon = iconFor(kpi);

  const format = (v: number) =>
    kpi.suffix
      ? `${v.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}${kpi.suffix}`
      : formatCompactBRL(v);

  return (
    <GlassCard className="p-5">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2.5">
          <motion.span
            initial={{ scale: 0, rotate: -30 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.1 + index * 0.06, type: "spring", stiffness: 260, damping: 18 }}
            className="grid h-9 w-9 place-items-center rounded-xl"
            style={{ background: `${color}1f`, color }}
          >
            <Icon className="h-[18px] w-[18px]" />
          </motion.span>
          <Tooltip>
            <TooltipTrigger asChild>
              <span className="text-sm font-medium text-muted-foreground">
                {kpi.label}
              </span>
            </TooltipTrigger>
            <TooltipContent>{kpi.hint}</TooltipContent>
          </Tooltip>
        </div>
        <DeltaBadge value={kpi.deltaPct} goodWhenUp={kpi.goodWhenUp} />
      </div>

      <div className="mt-4 flex items-end justify-between gap-3">
        <div>
          <p className="text-[26px] font-semibold leading-none tracking-tight tabular">
            <AnimatedNumber
              value={kpi.value}
              format={format}
              delay={0.15 + index * 0.05}
            />
          </p>
          <p className="mt-1.5 text-[11px] text-muted-foreground">{kpi.hint}</p>
        </div>
        <div className="shrink-0">
          <Sparkline
            data={kpi.spark}
            color={color}
            width={96}
            height={38}
          />
        </div>
      </div>

      {/* base glow line */}
      <div
        className="mt-4 h-px w-full opacity-60"
        style={{
          background: `linear-gradient(90deg, transparent, ${color}55, transparent)`,
        }}
      />
    </GlassCard>
  );
}

export function KpiGrid({ kpis }: { kpis: Kpi[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {kpis.map((kpi, i) => (
        <motion.div
          key={kpi.id}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.07, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <KpiCard kpi={kpi} index={i} />
        </motion.div>
      ))}
    </div>
  );
}
