"use client";

import * as React from "react";
import {
  Area,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { cashflow } from "@/data/finance";
import { useChartColors } from "@/hooks/use-chart-colors";
import { ChartTooltip } from "../shared";
import { formatCompactBRL } from "@/lib/utils";

export function CashFlowChart() {
  const c = useChartColors();

  return (
    <ResponsiveContainer width="100%" height={300}>
      <ComposedChart data={cashflow} margin={{ top: 10, right: 8, left: 4, bottom: 0 }}>
        <defs>
          <linearGradient id="cf-saldo" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={c.cashflow} stopOpacity={0.45} />
            <stop offset="100%" stopColor={c.cashflow} stopOpacity={0} />
          </linearGradient>
          <linearGradient id="cf-entrada" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={c.profit} stopOpacity={0.3} />
            <stop offset="100%" stopColor={c.profit} stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke={c.border} vertical={false} />
        <XAxis
          dataKey="month"
          stroke={c["muted-foreground"]}
          tickLine={false}
          axisLine={false}
          fontSize={11}
          dy={6}
        />
        <YAxis
          stroke={c["muted-foreground"]}
          tickLine={false}
          axisLine={false}
          fontSize={11}
          width={52}
          tickFormatter={(v) => formatCompactBRL(v).replace("R$ ", "")}
        />
        <Tooltip content={<ChartTooltip />} cursor={{ stroke: c.border }} />
        <Area
          type="monotone"
          dataKey="entrada"
          name="Entradas"
          stroke={c.profit}
          strokeWidth={2}
          fill="url(#cf-entrada)"
          animationDuration={1400}
        />
        <Area
          type="monotone"
          dataKey="saldo"
          name="Saldo"
          stroke={c.cashflow}
          strokeWidth={2.4}
          fill="url(#cf-saldo)"
          animationDuration={1600}
        />
        <Line
          type="monotone"
          dataKey="saida"
          name="Saídas"
          stroke={c.expense}
          strokeWidth={2}
          dot={false}
          strokeDasharray="5 4"
          animationDuration={1400}
        />
      </ComposedChart>
    </ResponsiveContainer>
  );
}
