"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Clock, AlertCircle, type LucideIcon } from "lucide-react";
import { invoiceTotals } from "@/data/records";
import { InvoiceStatus } from "@/lib/types";
import { GlassCard } from "@/components/fx/glass-card";
import { AnimatedNumber } from "@/components/fx/animated-number";
import { formatCompactBRL, cn } from "@/lib/utils";

const CONFIG: {
  status: InvoiceStatus;
  icon: LucideIcon;
  tone: string;
  ring: string;
  amount: number;
  desc: string;
}[] = [
  {
    status: "Recebido",
    icon: CheckCircle2,
    tone: "text-success bg-success/12",
    ring: "ring-success/20",
    amount: invoiceTotals.recebido,
    desc: "Liquidado no período",
  },
  {
    status: "Pendente",
    icon: Clock,
    tone: "text-warning bg-warning/12",
    ring: "ring-warning/20",
    amount: invoiceTotals.pendente,
    desc: "A vencer nos próximos dias",
  },
  {
    status: "Atrasado",
    icon: AlertCircle,
    tone: "text-destructive bg-destructive/12",
    ring: "ring-destructive/20",
    amount: invoiceTotals.atrasado,
    desc: "Requer cobrança imediata",
  },
];

export function StatusSummary() {
  const total = CONFIG.reduce((a, b) => a + b.amount, 0);
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {CONFIG.map((c, i) => {
        const Icon = c.icon;
        const pct = (c.amount / total) * 100;
        return (
          <motion.div
            key={c.status}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <GlassCard className={cn("p-4 ring-1", c.ring)} spotlight>
              <div className="flex items-center justify-between">
                <div className={cn("grid h-9 w-9 place-items-center rounded-lg", c.tone)}>
                  <Icon className="h-[18px] w-[18px]" />
                </div>
                <span className="text-xs font-medium tabular text-muted-foreground">
                  {pct.toFixed(0)}%
                </span>
              </div>
              <p className="mt-3 text-xl font-semibold tracking-tight tabular">
                <AnimatedNumber value={c.amount} format={formatCompactBRL} delay={i * 0.05} />
              </p>
              <p className="text-sm font-medium text-foreground">{c.status}</p>
              <p className="text-xs text-muted-foreground">{c.desc}</p>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-secondary">
                <motion.div
                  className={cn("h-full rounded-full", c.tone.split(" ")[0].replace("text-", "bg-"))}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${pct}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.2 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </GlassCard>
          </motion.div>
        );
      })}
    </div>
  );
}
