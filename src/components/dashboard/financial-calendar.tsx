"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { calendarEvents, navMeta } from "@/data/records";
import { formatCompactBRL, cn } from "@/lib/utils";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const WEEKDAYS = ["D", "S", "T", "Q", "Q", "S", "S"];
const TODAY = 12;

export function FinancialCalendar() {
  const byDay = React.useMemo(() => {
    const map = new Map<number, typeof calendarEvents>();
    for (const e of calendarEvents) {
      map.set(e.day, [...(map.get(e.day) ?? []), e]);
    }
    return map;
  }, []);

  const cells: (number | null)[] = [
    ...Array(navMeta.firstWeekday).fill(null),
    ...Array.from({ length: navMeta.daysInMonth }, (_, i) => i + 1),
  ];

  return (
    <div>
      <div className="mb-2 grid grid-cols-7 gap-1">
        {WEEKDAYS.map((w, i) => (
          <div key={i} className="py-1 text-center text-[10px] font-semibold uppercase text-muted-foreground/70">
            {w}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {cells.map((day, i) => {
          if (day === null) return <div key={`b-${i}`} />;
          const events = byDay.get(day);
          const isToday = day === TODAY;
          const hasIn = events?.some((e) => e.kind === "in");
          const hasOut = events?.some((e) => e.kind === "out");

          const cell = (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.005 }}
              className={cn(
                "relative flex aspect-square flex-col items-center justify-center rounded-lg border text-xs transition-colors",
                isToday
                  ? "border-brand/50 bg-brand/10 font-semibold text-foreground"
                  : events
                    ? "border-border/60 bg-secondary/40 hover:bg-accent/60"
                    : "border-transparent text-muted-foreground/60 hover:bg-accent/30"
              )}
            >
              <span className={cn(isToday && "text-brand")}>{day}</span>
              {events && (
                <div className="mt-1 flex gap-0.5">
                  {hasIn && <span className="h-1 w-1 rounded-full bg-success" />}
                  {hasOut && <span className="h-1 w-1 rounded-full bg-destructive" />}
                </div>
              )}
            </motion.div>
          );

          if (!events) return <div key={day}>{cell}</div>;

          return (
            <Tooltip key={day}>
              <TooltipTrigger asChild>
                <div>{cell}</div>
              </TooltipTrigger>
              <TooltipContent side="top" className="space-y-1">
                <p className="text-[11px] font-medium">{day} de {navMeta.monthName}</p>
                {events.map((e, j) => (
                  <div key={j} className="flex items-center justify-between gap-3 text-xs">
                    <span className="text-muted-foreground">{e.label}</span>
                    <span className={cn("font-semibold tabular", e.kind === "in" ? "text-success" : "text-destructive")}>
                      {e.kind === "in" ? "+" : "−"}
                      {formatCompactBRL(Math.abs(e.amount))}
                    </span>
                  </div>
                ))}
              </TooltipContent>
            </Tooltip>
          );
        })}
      </div>

      <div className="mt-4 flex items-center justify-center gap-4 text-[11px] text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-success" /> Entradas
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-destructive" /> Saídas
        </span>
      </div>
    </div>
  );
}
