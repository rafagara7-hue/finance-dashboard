"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { clients } from "@/data/records";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { formatCompactBRL, initials, cn } from "@/lib/utils";

const STATUS: Record<string, "default" | "secondary" | "warning"> = {
  Ativo: "default",
  Novo: "warning",
  Inativo: "secondary",
};

export function ClientsList({ limit }: { limit?: number }) {
  const data = limit ? clients.slice(0, limit) : clients;
  const max = Math.max(...data.map((c) => c.totalBilled));

  return (
    <div className="space-y-1">
      {data.map((c, i) => {
        const up = c.trend >= 0;
        return (
          <motion.div
            key={c.id}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="group rounded-xl px-2 py-2.5 transition-colors hover:bg-accent/40"
          >
            <div className="flex items-center gap-3">
              <Avatar className="h-9 w-9">
                <AvatarFallback className="bg-brand-gradient text-[11px] text-primary-foreground">
                  {initials(c.company)}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className="truncate text-sm font-medium">{c.company}</p>
                  <Badge variant={STATUS[c.status]} className="px-1.5 py-0 text-[10px]">
                    {c.status}
                  </Badge>
                </div>
                <p className="truncate text-xs text-muted-foreground">
                  {c.invoices} faturas · {c.name}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold tabular">
                  {formatCompactBRL(c.totalBilled)}
                </p>
                <span
                  className={cn(
                    "inline-flex items-center gap-0.5 text-[11px] font-medium tabular",
                    up ? "text-success" : "text-destructive"
                  )}
                >
                  {up ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                  {Math.abs(c.trend).toFixed(1)}%
                </span>
              </div>
            </div>
            <div className="mt-2 h-1 overflow-hidden rounded-full bg-secondary">
              <motion.div
                className="h-full rounded-full bg-brand-gradient"
                initial={{ width: 0 }}
                whileInView={{ width: `${(c.totalBilled / max) * 100}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: 0.1 + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
