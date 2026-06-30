"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";

const TOKENS = [
  "revenue",
  "profit",
  "cost",
  "expense",
  "cashflow",
  "brand",
  "brand-2",
  "muted-foreground",
  "border",
  "foreground",
] as const;

type Token = (typeof TOKENS)[number];
export type ChartColors = Record<Token, string>;

function read(): ChartColors {
  const styles = getComputedStyle(document.documentElement);
  const out = {} as ChartColors;
  for (const token of TOKENS) {
    const key = token === "brand" || token === "brand-2" ? token : `chart-${token}`;
    const fallbackKey = token;
    const raw =
      styles.getPropertyValue(`--${key}`).trim() ||
      styles.getPropertyValue(`--${fallbackKey}`).trim();
    out[token] = raw ? `hsl(${raw})` : "hsl(162 77% 55%)";
  }
  return out;
}

const FALLBACK: ChartColors = {
  revenue: "hsl(215 90% 64%)",
  profit: "hsl(162 77% 55%)",
  cost: "hsl(38 95% 62%)",
  expense: "hsl(350 85% 66%)",
  cashflow: "hsl(255 85% 72%)",
  brand: "hsl(162 77% 55%)",
  "brand-2": "hsl(180 76% 46%)",
  "muted-foreground": "hsl(217 13% 62%)",
  border: "hsl(220 18% 15%)",
  foreground: "hsl(210 24% 95%)",
};

/** Resolves CSS theme variables into concrete colors usable by Recharts SVG attrs. */
export function useChartColors(): ChartColors {
  const { resolvedTheme } = useTheme();
  const [colors, setColors] = useState<ChartColors>(FALLBACK);

  useEffect(() => {
    setColors(read());
  }, [resolvedTheme]);

  return colors;
}
