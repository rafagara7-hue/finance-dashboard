"use client";

import * as React from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { annual } from "@/data/finance";
import { useChartColors } from "@/hooks/use-chart-colors";
import { ChartTooltip } from "../shared";
import { formatCompactBRL } from "@/lib/utils";

export function AnnualComparisonChart() {
  const c = useChartColors();
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={annual} margin={{ top: 10, right: 8, left: 4, bottom: 0 }} barGap={2} barCategoryGap="22%">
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
        <Tooltip content={<ChartTooltip />} cursor={{ fill: c.border, fillOpacity: 0.2 }} />
        <Legend
          iconType="circle"
          iconSize={8}
          wrapperStyle={{ fontSize: 11, paddingTop: 8 }}
        />
        <Bar dataKey="2024" name="2024" fill={c["muted-foreground"]} fillOpacity={0.5} radius={[4, 4, 0, 0]} maxBarSize={14} animationDuration={1100} />
        <Bar dataKey="2025" name="2025" fill={c.revenue} fillOpacity={0.85} radius={[4, 4, 0, 0]} maxBarSize={14} animationDuration={1300} />
        <Bar dataKey="2026" name="2026" fill={c.brand} radius={[4, 4, 0, 0]} maxBarSize={14} animationDuration={1500} />
      </BarChart>
    </ResponsiveContainer>
  );
}
