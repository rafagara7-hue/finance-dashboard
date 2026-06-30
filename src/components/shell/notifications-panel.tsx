"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bell,
  CheckCheck,
  CreditCard,
  Sparkles,
  AlertTriangle,
  Target,
  Settings2,
  X,
  type LucideIcon,
} from "lucide-react";
import { useUIStore } from "@/store/ui-store";
import { useNotifications } from "@/store/notifications-store";
import { NotificationType } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const ICONS: Record<NotificationType, LucideIcon> = {
  payment: CreditCard,
  insight: Sparkles,
  alert: AlertTriangle,
  goal: Target,
  system: Settings2,
};

const TONES: Record<NotificationType, string> = {
  payment: "text-success bg-success/12",
  insight: "text-brand bg-brand/12",
  alert: "text-destructive bg-destructive/12",
  goal: "text-warning bg-warning/12",
  system: "text-muted-foreground bg-muted",
};

function rel(min: number) {
  if (min < 60) return `${min} min`;
  if (min < 1440) return `${Math.floor(min / 60)} h`;
  return `${Math.floor(min / 1440)} d`;
}

export function NotificationsPanel() {
  const { notificationsOpen, setNotificationsOpen } = useUIStore();
  const { items, markAllRead, toggleRead } = useNotifications();

  return (
    <AnimatePresence>
      {notificationsOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setNotificationsOpen(false)}
            className="fixed inset-0 z-50 bg-background/50 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 36 }}
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col glass-strong border-l border-border shadow-elevated"
          >
            <div className="flex items-center justify-between border-b border-border/60 px-5 py-4">
              <div className="flex items-center gap-2">
                <Bell className="h-4 w-4 text-brand" />
                <h2 className="text-sm font-semibold">Notificações</h2>
              </div>
              <div className="flex items-center gap-1">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={markAllRead}
                  className="gap-1.5 text-xs text-muted-foreground"
                >
                  <CheckCheck className="h-3.5 w-3.5" />
                  Marcar lidas
                </Button>
                <button
                  onClick={() => setNotificationsOpen(false)}
                  className="grid h-8 w-8 place-items-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 space-y-1.5 overflow-y-auto p-3">
              {items.map((n, i) => {
                const Icon = ICONS[n.type];
                return (
                  <motion.button
                    key={n.id}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    onClick={() => toggleRead(n.id)}
                    className={cn(
                      "flex w-full gap-3 rounded-xl border border-transparent p-3 text-left transition-colors hover:border-border hover:bg-accent/40",
                      !n.read && "bg-accent/30"
                    )}
                  >
                    <div
                      className={cn(
                        "grid h-9 w-9 shrink-0 place-items-center rounded-lg",
                        TONES[n.type]
                      )}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="truncate text-sm font-medium">{n.title}</p>
                        <span className="shrink-0 text-[11px] text-muted-foreground">
                          {rel(n.minutesAgo)}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {n.description}
                      </p>
                    </div>
                    {!n.read && (
                      <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand" />
                    )}
                  </motion.button>
                );
              })}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
