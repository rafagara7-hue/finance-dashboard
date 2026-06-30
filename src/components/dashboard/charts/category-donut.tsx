"use client";

import * as React from "react";
import { Cell, Pie, PieChart, ResponsiveContainer, Sector } from "recharts";
import { CategorySlice } from "@/lib/types";
import { AnimatedNumber } from "@/components/fx/animated-number";
import { formatCompactBRL, formatCurrency, cn } from "@/lib/utils";

function ActiveShape(props: any) {
  const { cx, cy, innerRadius, outerRadius, startAngle, endAngle, fill } = props;
  return (
    <g>
      <Sector
        cx={cx}
        cy={cy}
        innerRadius={innerRadius}
        outerRadius={outerRadius + 6}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
        cornerRadius={4}
      />
    </g>
  );
}

export function CategoryDonut({
  data,
  centerLabel,
}: {
  data: CategorySlice[];
  centerLabel: string;
}) {
  const [active, setActive] = React.useState<number | undefined>(undefined);
  const total = React.useMemo(() => data.reduce((a, b) => a + b.value, 0), [data]);
  const shown = active != null ? data[active] : undefined;

  return (
    <div className="flex flex-col items-center gap-5 sm:flex-row">
      <div className="relative h-[200px] w-[200px] shrink-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius={66}
              outerRadius={92}
              paddingAngle={2}
              cornerRadius={4}
              startAngle={90}
              endAngle={-270}
              activeIndex={active}
              activeShape={ActiveShape}
              onMouseEnter={(_, i) => setActive(i)}
              onMouseLeave={() => setActive(undefined)}
              animationDuration={1200}
              stroke="none"
            >
              {data.map((d) => (
                <Cell key={d.name} fill={d.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
            {shown ? shown.name : centerLabel}
          </p>
          <p className="mt-1 text-lg font-semibold tabular">
            {shown ? (
              formatCompactBRL(shown.value)
            ) : (
              <AnimatedNumber value={total} format={formatCompactBRL} />
            )}
          </p>
          {shown && (
            <p className="text-[11px] text-muted-foreground">
              {((shown.value / total) * 100).toFixed(1)}%
            </p>
          )}
        </div>
      </div>

      <div className="w-full flex-1 space-y-1.5">
        {data.map((d, i) => {
          const pct = (d.value / total) * 100;
          return (
            <button
              key={d.name}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(undefined)}
              className={cn(
                "flex w-full items-center gap-3 rounded-lg px-2 py-1.5 text-left transition-colors",
                active === i ? "bg-accent/60" : "hover:bg-accent/30"
              )}
            >
              <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: d.color }} />
              <span className="flex-1 truncate text-sm text-foreground">{d.name}</span>
              <span className="text-xs tabular text-muted-foreground">{pct.toFixed(0)}%</span>
              <span className="w-20 text-right text-xs font-medium tabular text-foreground">
                {formatCurrency(d.value)}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
