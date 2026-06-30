"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  TrendingUp,
  ShieldAlert,
  Lightbulb,
  type LucideIcon,
} from "lucide-react";
import { insights } from "@/data/records";
import { Insight } from "@/lib/types";
import { GlassCard } from "@/components/fx/glass-card";
import { cn } from "@/lib/utils";

const TONE: Record<Insight["tone"], { icon: LucideIcon; color: string }> = {
  positive: { icon: TrendingUp, color: "hsl(var(--success))" },
  watch: { icon: ShieldAlert, color: "hsl(var(--warning))" },
  neutral: { icon: Lightbulb, color: "hsl(var(--info))" },
};

export function AiInsightsHeader() {
  return (
    <div className="flex items-center gap-2.5">
      <motion.span
        animate={{ rotate: [0, 8, -8, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="grid h-8 w-8 place-items-center rounded-lg bg-brand/12 text-brand"
      >
        <Sparkles className="h-4 w-4" />
      </motion.span>
      <div>
        <div className="flex items-center gap-2">
          <h2 className="text-sm font-semibold tracking-tight md:text-base text-gradient-brand">
            NEXUS AI
          </h2>
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand" />
          </span>
        </div>
        <p className="text-xs text-muted-foreground">Insights gerados em tempo real</p>
      </div>
    </div>
  );
}

export function AiInsights({ columns = 2 }: { columns?: 1 | 2 }) {
  return (
    <div className={cn("grid gap-4", columns === 2 ? "md:grid-cols-2" : "grid-cols-1")}>
      {insights.map((ins, i) => {
        const tone = TONE[ins.tone];
        const Icon = tone.icon;
        return (
          <motion.div
            key={ins.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <GlassCard className="h-full p-4">
              <div className="flex items-start gap-3">
                <span
                  className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg"
                  style={{ background: `${tone.color}1f`, color: tone.color }}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span
                      className="rounded-full px-1.5 py-0.5 text-[10px] font-medium"
                      style={{ background: `${tone.color}1f`, color: tone.color }}
                    >
                      {ins.tag}
                    </span>
                    <span className="ml-auto font-mono text-[10px] text-muted-foreground">
                      {ins.confidence}% confiança
                    </span>
                  </div>
                  <h3 className="mt-2 text-sm font-semibold leading-snug">{ins.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {ins.body}
                  </p>
                  <div className="mt-3 h-1 overflow-hidden rounded-full bg-secondary">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: tone.color }}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${ins.confidence}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.2 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        );
      })}
    </div>
  );
}
