"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/** The NEXUS mark — a connected-node glyph in the brand gradient. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={cn("h-8 w-8", className)}
      fill="none"
      aria-hidden
    >
      <defs>
        <linearGradient id="nexus-grad" x1="0" y1="0" x2="32" y2="32">
          <stop offset="0%" stopColor="hsl(var(--brand))" />
          <stop offset="100%" stopColor="hsl(var(--brand-2))" />
        </linearGradient>
      </defs>
      <rect
        x="1.5"
        y="1.5"
        width="29"
        height="29"
        rx="8"
        stroke="url(#nexus-grad)"
        strokeWidth="1.5"
        opacity="0.5"
      />
      <path
        d="M9 22V10l14 12V10"
        stroke="url(#nexus-grad)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="9" cy="10" r="2.1" fill="hsl(var(--brand))" />
      <circle cx="23" cy="22" r="2.1" fill="hsl(var(--brand-2))" />
    </svg>
  );
}

export function Logo({
  collapsed,
  className,
}: {
  collapsed?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <motion.div
        whileHover={{ rotate: -8, scale: 1.06 }}
        transition={{ type: "spring", stiffness: 300, damping: 16 }}
        className="relative grid place-items-center"
      >
        <LogoMark />
        <div className="absolute inset-0 -z-10 rounded-full bg-brand/30 blur-xl" />
      </motion.div>
      {!collapsed && (
        <div className="flex flex-col leading-none">
          <span className="text-[15px] font-semibold tracking-tight text-foreground">
            NEXUS
          </span>
          <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
            Financial Intelligence
          </span>
        </div>
      )}
    </div>
  );
}
