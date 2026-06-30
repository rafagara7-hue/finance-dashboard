"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useMounted } from "@/hooks/use-mounted";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();
  const isDark = resolvedTheme === "dark";

  function toggle() {
    // animate color tokens smoothly during the swap
    document.documentElement.classList.add("theme-transition");
    setTheme(isDark ? "light" : "dark");
    window.setTimeout(
      () => document.documentElement.classList.remove("theme-transition"),
      600
    );
  }

  return (
    <button
      onClick={toggle}
      aria-label="Alternar tema"
      className={cn(
        "relative grid h-9 w-9 place-items-center overflow-hidden rounded-lg border border-border bg-secondary/40 text-foreground transition-colors hover:bg-accent",
        className
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={mounted ? (isDark ? "moon" : "sun") : "placeholder"}
          initial={{ y: 14, opacity: 0, rotate: -40 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={{ y: -14, opacity: 0, rotate: 40 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="absolute"
        >
          {!mounted ? (
            <Sun className="h-[18px] w-[18px]" />
          ) : isDark ? (
            <Moon className="h-[18px] w-[18px] text-brand" />
          ) : (
            <Sun className="h-[18px] w-[18px] text-warning" />
          )}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
