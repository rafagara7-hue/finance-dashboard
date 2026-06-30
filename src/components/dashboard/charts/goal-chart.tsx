"use client";

import * as React from "react";
import {
  PolarAngleAxis,
  RadialBar,
  RadialBarChart,
  ResponsiveContainer,
  Bar,
  BarChart,
  CartesianGrid,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { goalProgress, goals } from "@/data/finance";
import { useChartColors } from "@/hooks/use-chart-colors";
import { AnimatedNumber } from "@/components/fx/animated-number";
import { ChartTooltip } from "../shared";
import { formatCompactBRL } from "@/lib/utils";

export function GoalGauge() {
  const c = useChartColors();
  const data = [{ name: "meta", value: goalProgress, fill: c.brand }];

  return (
    <div className="relative grid place-items-center">
      <ResponsiveContainer width="100%" height={220}>
        <RadialBarChart
          innerRadius="74%"
          outerRadius="100%"
          data={data}
          startAngle={220}
          endAngle={-40}
          barSize={14}
        >
          <defs>
            <linearGradient id="goal-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={c.brand} />
              <stop offset="100%" stopColor={c["brand-2"]} />
            </linearGradient>
          </defs>
          <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
          <RadialBar
            background={{ fill: c.border }}
            dataKey="value"
            cornerRadius={999}
            fill="url(#goal-grad)"
            animationDuration={1600}
          />
        </RadialBarChart>
      </ResponsiveContainer>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
        <p className="text-3xl font-semibold tracking-tight tabular text-gradient-brand">
          <AnimatedNumber value={goalProgress} format={(v) => `${v.toFixed(1)}%`} />
        </p>
        <p className="mt-1 text-xs text-muted-foreground">da meta anual</p>
      </div>
    </div>
  );
}

export function GoalVsActualChart() {
  const c = useChartColors();
  return (
    <ResponsiveContainer width="100%" height={200}>
      <BarChart data={goals} margin={{ top: 6, right: 4, left: 4, bottom: 0 }} barGap={-14}>
        <CartesianGrid strokeDasharray="3 3" stroke={c.border} vertical={false} />
        <XAxis dataKey="month" stroke={c["muted-foreground"]} tickLine={false} axisLine={false} fontSize={10} dy={4} />
        <YAxis hide />
        <Tooltip content={<ChartTooltip />} cursor={{ fill: c.border, fillOpacity: 0.2 }} />
        <Bar dataKey="meta" name="Meta" fill={c.border} radius={[4, 4, 0, 0]} maxBarSize={22} />
        <Bar dataKey="realizado" name="Realizado" fill={c.brand} radius={[4, 4, 0, 0]} maxBarSize={12} animationDuration={1300} />
      </BarChart>
    </ResponsiveContainer>
  );
}
