"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ArrowDownLeft } from "lucide-react";
import { payments } from "@/data/records";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { formatCurrency, initials, cn } from "@/lib/utils";

function rel(min: number) {
  if (min < 60) return `há ${min} min`;
  if (min < 1440) return `há ${Math.floor(min / 60)} h`;
  return `há ${Math.floor(min / 1440)} d`;
}

export function RecentPayments() {
  return (
    <div className="space-y-1">
      {payments.map((p, i) => (
        <motion.div
          key={p.id}
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.05 }}
          className="group flex items-center gap-3 rounded-xl px-2 py-2.5 transition-colors hover:bg-accent/40"
        >
          <div className="relative">
            <Avatar className="h-9 w-9">
              <AvatarFallback className="bg-secondary text-[11px]">
                {initials(p.client)}
              </AvatarFallback>
            </Avatar>
            <span className="absolute -bottom-0.5 -right-0.5 grid h-4 w-4 place-items-center rounded-full bg-success text-background ring-2 ring-card">
              <ArrowDownLeft className="h-2.5 w-2.5" />
            </span>
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{p.client}</p>
            <p className="text-xs text-muted-foreground">
              {p.method} · {rel(p.minutesAgo)}
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm font-semibold tabular text-success">
              +{formatCurrency(p.amount)}
            </p>
            <p
              className={cn(
                "text-[11px]",
                p.status === "Recebido" ? "text-muted-foreground" : "text-warning"
              )}
            >
              {p.status}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
