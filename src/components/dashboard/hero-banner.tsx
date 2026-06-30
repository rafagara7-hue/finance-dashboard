"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Download, Sparkles } from "lucide-react";
import { cashBalance, kpis } from "@/data/finance";
import { GlassCard } from "@/components/fx/glass-card";
import { Particles } from "@/components/fx/particles";
import { Scene } from "@/components/fx/scene";
import { AnimatedNumber } from "@/components/fx/animated-number";
import { Magnetic } from "@/components/fx/magnetic";
import { Button } from "@/components/ui/button";
import { DeltaBadge } from "./shared";
import { formatCompactBRL } from "@/lib/utils";

export function HeroBanner() {
  const receita = kpis[0];

  return (
    <GlassCard className="relative overflow-hidden p-6 md:p-8" spotlight gradientBorder>
      <Particles count={40} />

      {/* glow accents */}
      <div className="pointer-events-none absolute -right-10 top-0 h-64 w-64 rounded-full bg-brand/20 blur-[90px]" />
      <div className="pointer-events-none absolute -left-16 bottom-0 h-56 w-56 rounded-full bg-brand-2/15 blur-[90px]" />

      <div className="relative z-10 grid items-center gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-brand/25 bg-brand/10 px-3 py-1 text-xs font-medium text-brand"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Performance acima da meta neste trimestre
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 text-2xl font-semibold tracking-tight md:text-[34px] md:leading-[1.1]"
          >
            Bom dia, Marina.{" "}
            <span className="text-gradient">
              Sua receita cresceu {receita.deltaPct}% este mês.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mt-3 max-w-lg text-sm text-muted-foreground"
          >
            Clareza absoluta sobre cada centavo. Acompanhe receita, lucro e fluxo
            de caixa da sua operação em tempo real.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-6 flex flex-wrap items-center gap-6"
          >
            <div>
              <p className="text-xs text-muted-foreground">Receita acumulada</p>
              <div className="mt-1 flex items-center gap-2">
                <p className="text-2xl font-semibold tabular">
                  <AnimatedNumber value={receita.value} format={formatCompactBRL} delay={0.4} />
                </p>
                <DeltaBadge value={receita.deltaPct} />
              </div>
            </div>
            <div className="h-10 w-px bg-border" />
            <div>
              <p className="text-xs text-muted-foreground">Saldo em caixa</p>
              <p className="mt-1 text-2xl font-semibold tabular text-gradient-brand">
                <AnimatedNumber value={cashBalance} format={formatCompactBRL} delay={0.5} />
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mt-7 flex flex-wrap gap-3"
          >
            <Magnetic strength={0.3}>
              <Button className="gap-1.5">
                Ver relatório completo
                <ArrowUpRight className="h-4 w-4" />
              </Button>
            </Magnetic>
            <Button variant="glass" className="gap-1.5">
              <Download className="h-4 w-4" />
              Exportar
            </Button>
          </motion.div>
        </div>

        <div className="relative hidden h-56 lg:block">
          <Scene className="absolute inset-0" />
        </div>
      </div>
    </GlassCard>
  );
}
