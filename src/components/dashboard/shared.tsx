import * as React from "react";
import { ArrowDownRight, ArrowUpRight, type LucideIcon } from "lucide-react";
import { GlassCard } from "@/components/fx/glass-card";
import { formatCurrency, formatPercent, cn } from "@/lib/utils";

/* ------------------------------ DeltaBadge ------------------------------ */

export function DeltaBadge({
  value,
  goodWhenUp = true,
  className,
}: {
  value: number;
  goodWhenUp?: boolean;
  className?: string;
}) {
  const up = value >= 0;
  const good = up === goodWhenUp;
  const Icon = up ? ArrowUpRight : ArrowDownRight;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-xs font-semibold tabular",
        good ? "bg-success/12 text-success" : "bg-destructive/12 text-destructive",
        className
      )}
    >
      <Icon className="h-3 w-3" />
      {formatPercent(Math.abs(value)).replace("+", "")}
    </span>
  );
}

/* ----------------------------- SectionHeader ---------------------------- */

export function SectionHeader({
  title,
  subtitle,
  action,
  icon: Icon,
}: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  icon?: LucideIcon;
}) {
  return (
    <div className="mb-4 flex items-end justify-between gap-4">
      <div className="flex items-start gap-2.5">
        {Icon && (
          <span className="mt-0.5 grid h-7 w-7 place-items-center rounded-lg bg-brand/12 text-brand">
            <Icon className="h-4 w-4" />
          </span>
        )}
        <div>
          <h2 className="text-sm font-semibold tracking-tight md:text-base">
            {title}
          </h2>
          {subtitle && (
            <p className="text-xs text-muted-foreground">{subtitle}</p>
          )}
        </div>
      </div>
      {action}
    </div>
  );
}

/* ------------------------------- ChartCard ------------------------------ */

export function ChartCard({
  title,
  subtitle,
  icon,
  action,
  children,
  className,
  bodyClassName,
}: {
  title: string;
  subtitle?: string;
  icon?: LucideIcon;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  bodyClassName?: string;
}) {
  return (
    <GlassCard className={cn("p-5", className)}>
      <SectionHeader title={title} subtitle={subtitle} icon={icon} action={action} />
      <div className={cn("relative", bodyClassName)}>{children}</div>
    </GlassCard>
  );
}

/* ---------------------------- Recharts tooltip -------------------------- */

interface TooltipPayload {
  name: string;
  value: number;
  color: string;
  dataKey: string;
}

export function ChartTooltip({
  active,
  payload,
  label,
  currency = true,
  suffix,
}: {
  active?: boolean;
  payload?: TooltipPayload[];
  label?: string;
  currency?: boolean;
  suffix?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg glass-strong px-3 py-2 shadow-elevated">
      {label && (
        <p className="mb-1.5 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
          {label}
        </p>
      )}
      <div className="space-y-1">
        {payload.map((p) => (
          <div key={p.dataKey} className="flex items-center gap-2 text-xs">
            <span
              className="h-2 w-2 rounded-full"
              style={{ background: p.color }}
            />
            <span className="text-muted-foreground">{p.name}</span>
            <span className="ml-auto font-semibold tabular text-foreground">
              {currency
                ? formatCurrency(p.value)
                : `${p.value.toLocaleString("pt-BR")}${suffix ?? ""}`}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
