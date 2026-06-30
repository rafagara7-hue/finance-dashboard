"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ArrowDownLeft, ArrowUpRight, Flag } from "lucide-react";
import { timeline } from "@/data/records";
import { formatCurrency, cn } from "@/lib/utils";

const CONF = {
  in: { icon: ArrowDownLeft, tone: "text-success bg-success/12 ring-success/20" },
  out: { icon: ArrowUpRight, tone: "text-destructive bg-destructive/12 ring-destructive/20" },
  milestone: { icon: Flag, tone: "text-brand bg-brand/12 ring-brand/20" },
};

function rel(d: number) {
  if (d === 0) return "Hoje";
  if (d === 1) return "Ontem";
  return `há ${d} dias`;
}

export function FinancialTimeline() {
  return (
    <div className="relative">
      <div className="absolute bottom-2 left-[18px] top-2 w-px bg-gradient-to-b from-border via-border to-transparent" />
      <div className="space-y-1">
        {timeline.map((e, i) => {
          const c = CONF[e.type];
          const Icon = c.icon;
          return (
            <motion.div
              key={e.id}
              initial={{ opacity: 0, x: -14 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex gap-3 rounded-xl px-1 py-2 transition-colors hover:bg-accent/30"
            >
              <div
                className={cn(
                  "relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-full ring-2",
                  c.tone
                )}
              >
                <Icon className="h-4 w-4" />
              </div>
              <div className="min-w-0 flex-1 pt-0.5">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-medium">{e.title}</p>
                  {e.amount != null && (
                    <span
                      className={cn(
                        "shrink-0 text-sm font-semibold tabular",
                        e.amount >= 0 ? "text-success" : "text-destructive"
                      )}
                    >
                      {e.amount >= 0 ? "+" : "−"}
                      {formatCurrency(Math.abs(e.amount))}
                    </span>
                  )}
                </div>
                <p className="text-xs text-muted-foreground">{e.detail}</p>
                <p className="mt-0.5 text-[11px] text-muted-foreground/70">{rel(e.daysAgo)}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
