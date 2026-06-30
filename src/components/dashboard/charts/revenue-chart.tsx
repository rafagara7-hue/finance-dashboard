"use client";

import * as React from "react";
import {
  Bar,
  CartesianGrid,
  Line,
  ComposedChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { monthly } from "@/data/finance";
import { useChartColors } from "@/hooks/use-chart-colors";
import { ChartTooltip } from "../shared";
import { formatCompactBRL } from "@/lib/utils";

/** Faturamento mensal — receita em barra com lucro sobreposto em linha. */
export function RevenueChart() {
  const c = useChartColors();
  return (
    <ResponsiveContainer width="100%" height={300}>
      <ComposedChart data={monthly} margin={{ top: 10, right: 8, left: 4, bottom: 0 }}>
        <defs>
          <linearGradient id="rev-bar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={c.revenue} stopOpacity={0.95} />
            <stop offset="100%" stopColor={c.revenue} stopOpacity={0.35} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke={c.border} vertical={false} />
        <XAxis dataKey="month" stroke={c["muted-foreground"]} tickLine={false} axisLine={false} fontSize={11} dy={6} />
        <YAxis
          stroke={c["muted-foreground"]}
          tickLine={false}
          axisLine={false}
          fontSize={11}
          width={52}
          tickFormatter={(v) => formatCompactBRL(v).replace("R$ ", "")}
        />
        <Tooltip content={<ChartTooltip />} cursor={{ fill: c.border, fillOpacity: 0.25 }} />
        <Bar dataKey="receita" name="Receita" fill="url(#rev-bar)" radius={[6, 6, 0, 0]} maxBarSize={26} animationDuration={1300} />
        <Line type="monotone" dataKey="lucro" name="Lucro" stroke={c.profit} strokeWidth={2.4} dot={{ r: 2.5, fill: c.profit, strokeWidth: 0 }} animationDuration={1500} />
      </ComposedChart>
    </ResponsiveContainer>
  );
}

/** Faturamento diário — linha suave com banda de meta. */
export function DailyRevenueChart({ data }: { data: { date: string; faturamento: number; meta: number }[] }) {
  const c = useChartColors();
  return (
    <ResponsiveContainer width="100%" height={220}>
      <ComposedChart data={data} margin={{ top: 8, right: 8, left: 4, bottom: 0 }}>
        <defs>
          <linearGradient id="daily-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={c.brand} stopOpacity={0.4} />
            <stop offset="100%" stopColor={c.brand} stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke={c.border} vertical={false} />
        <XAxis dataKey="date" stroke={c["muted-foreground"]} tickLine={false} axisLine={false} fontSize={10} interval={4} dy={6} />
        <YAxis hide domain={["dataMin - 8000", "dataMax + 6000"]} />
        <Tooltip content={<ChartTooltip />} cursor={{ stroke: c.border }} />
        <Line type="monotone" dataKey="meta" name="Meta" stroke={c["muted-foreground"]} strokeDasharray="4 4" strokeWidth={1.4} dot={false} />
        <Bar dataKey="faturamento" name="Faturamento" fill="url(#daily-fill)" radius={[3, 3, 0, 0]} maxBarSize={12} animationDuration={1200} />
      </ComposedChart>
    </ResponsiveContainer>
  );
}
