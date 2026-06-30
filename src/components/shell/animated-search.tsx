"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Search, CornerDownLeft } from "lucide-react";
import { navSections } from "@/config/nav";
import { clients } from "@/data/records";
import { cn } from "@/lib/utils";

interface Result {
  label: string;
  sub: string;
  href: string;
}

const pages: Result[] = navSections.flatMap((s) =>
  s.items.map((i) => ({ label: i.label, sub: s.title, href: i.href }))
);

const clientResults: Result[] = clients.map((c) => ({
  label: c.company,
  sub: c.name,
  href: "/clientes",
}));

export function AnimatedSearch() {
  const router = useRouter();
  const [focused, setFocused] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [active, setActive] = React.useState(0);

  const results = React.useMemo(() => {
    if (!query.trim()) return pages.slice(0, 4);
    const q = query.toLowerCase();
    return [...pages, ...clientResults]
      .filter((r) => r.label.toLowerCase().includes(q) || r.sub.toLowerCase().includes(q))
      .slice(0, 6);
  }, [query]);

  function go(r?: Result) {
    const target = r ?? results[active];
    if (!target) return;
    router.push(target.href);
    setQuery("");
    setFocused(false);
    (document.activeElement as HTMLElement)?.blur();
  }

  return (
    <div className="relative hidden sm:block">
      <motion.div
        animate={{ width: focused ? 360 : 248 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className={cn(
          "relative flex items-center gap-2 rounded-lg border bg-secondary/40 px-3 transition-colors",
          focused ? "border-brand/40 ring-2 ring-brand/15" : "border-border"
        )}
      >
        <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
        <input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
          }}
          onFocus={() => setFocused(true)}
          onBlur={() => setTimeout(() => setFocused(false), 150)}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") setActive((a) => Math.min(a + 1, results.length - 1));
            if (e.key === "ArrowUp") setActive((a) => Math.max(a - 1, 0));
            if (e.key === "Enter") go();
            if (e.key === "Escape") (e.target as HTMLElement).blur();
          }}
          placeholder="Buscar páginas, clientes…"
          className="h-9 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        />
        <kbd className="hidden shrink-0 rounded border border-border bg-background/60 px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground md:block">
          ⌘K
        </kbd>
      </motion.div>

      <AnimatePresence>
        {focused && results.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="absolute left-0 right-0 top-12 z-50 overflow-hidden rounded-xl glass-strong p-1.5 shadow-elevated"
          >
            {results.map((r, i) => (
              <button
                key={`${r.href}-${r.label}`}
                onMouseDown={(e) => e.preventDefault()}
                onMouseEnter={() => setActive(i)}
                onClick={() => go(r)}
                className={cn(
                  "flex w-full items-center justify-between rounded-lg px-3 py-2 text-left transition-colors",
                  active === i ? "bg-accent" : "hover:bg-accent/60"
                )}
              >
                <div>
                  <p className="text-sm text-foreground">{r.label}</p>
                  <p className="text-xs text-muted-foreground">{r.sub}</p>
                </div>
                {active === i && (
                  <CornerDownLeft className="h-3.5 w-3.5 text-muted-foreground" />
                )}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
