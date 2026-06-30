"use client";

import * as React from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { cn } from "@/lib/utils";

type DivProps = Omit<
  React.HTMLAttributes<HTMLDivElement>,
  | "onDrag"
  | "onDragStart"
  | "onDragEnd"
  | "onDragEnter"
  | "onDragExit"
  | "onDragLeave"
  | "onDragOver"
  | "onAnimationStart"
  | "onAnimationEnd"
  | "onAnimationIteration"
>;

interface GlassCardProps extends DivProps {
  /** Enables the cursor-tracking spotlight glow. */
  spotlight?: boolean;
  /** Adds the hairline brand gradient border. */
  gradientBorder?: boolean;
}

/**
 * Premium surface: glassmorphism + optional spotlight that follows the cursor
 * and an animated hairline gradient border. The signature card of NEXUS.
 */
export function GlassCard({
  className,
  children,
  spotlight = true,
  gradientBorder = true,
  ...props
}: GlassCardProps) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function onMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const { left, top } = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - left);
    mouseY.set(e.clientY - top);
  }

  const background = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, hsl(var(--brand) / 0.10), transparent 70%)`;

  return (
    <motion.div
      className={cn(
        "group relative overflow-hidden rounded-2xl glass shadow-soft",
        gradientBorder && "border-gradient",
        className
      )}
      {...props}
      onMouseMove={spotlight ? onMouseMove : undefined}
    >
      {spotlight && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}
