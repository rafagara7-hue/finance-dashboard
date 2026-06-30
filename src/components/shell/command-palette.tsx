"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { Search, Moon, Sun, ArrowRight, type LucideIcon } from "lucide-react";
import { navFooter, navSections } from "@/config/nav";
import { useUIStore } from "@/store/ui-store";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

interface Command {
  id: string;
  label: string;
  group: string;
  icon: LucideIcon;
  run: () => void;
  keywords?: string;
}

export function CommandPalette() {
  const router = useRouter();
  const { setTheme, resolvedTheme } = useTheme();
  const { commandOpen, setCommandOpen, toggleCommand } = useUIStore();
  const [query, setQuery] = React.useState("");
  const [active, setActive] = React.useState(0);

  React.useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        toggleCommand();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggleCommand]);

  React.useEffect(() => {
    if (!commandOpen) setQuery("");
  }, [commandOpen]);

  const commands = React.useMemo<Command[]>(() => {
    const nav = [...navSections.flatMap((s) => s.items), ...navFooter].map(
      (item) => ({
        id: `nav-${item.href}`,
        label: item.label,
        group: "Navegação",
        icon: item.icon,
        run: () => router.push(item.href),
      })
    );
    const actions: Command[] = [
      {
        id: "theme",
        label: resolvedTheme === "dark" ? "Mudar para tema claro" : "Mudar para tema escuro",
        group: "Ações",
        icon: resolvedTheme === "dark" ? Sun : Moon,
        run: () => setTheme(resolvedTheme === "dark" ? "light" : "dark"),
      },
    ];
    return [...nav, ...actions];
  }, [router, setTheme, resolvedTheme]);

  const filtered = React.useMemo(() => {
    if (!query.trim()) return commands;
    const q = query.toLowerCase();
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.group.toLowerCase().includes(q) ||
        c.keywords?.includes(q)
    );
  }, [commands, query]);

  React.useEffect(() => setActive(0), [query]);

  function execute(c?: Command) {
    const target = c ?? filtered[active];
    if (!target) return;
    target.run();
    setCommandOpen(false);
  }

  const groups = React.useMemo(() => {
    const map = new Map<string, Command[]>();
    filtered.forEach((c) => {
      map.set(c.group, [...(map.get(c.group) ?? []), c]);
    });
    return Array.from(map.entries());
  }, [filtered]);

  let runningIndex = -1;

  return (
    <Dialog open={commandOpen} onOpenChange={setCommandOpen}>
      <DialogContent hideClose className="max-w-xl overflow-hidden p-0">
        <DialogTitle className="sr-only">Paleta de comandos</DialogTitle>
        <div className="flex items-center gap-3 border-b border-border/60 px-4">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setActive((a) => Math.min(a + 1, filtered.length - 1));
              }
              if (e.key === "ArrowUp") {
                e.preventDefault();
                setActive((a) => Math.max(a - 1, 0));
              }
              if (e.key === "Enter") execute();
            }}
            placeholder="Digite um comando ou busque…"
            className="h-14 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
          <kbd className="rounded border border-border bg-secondary/60 px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
            ESC
          </kbd>
        </div>

        <div className="max-h-[340px] overflow-y-auto p-2">
          {groups.length === 0 && (
            <p className="px-3 py-8 text-center text-sm text-muted-foreground">
              Nenhum resultado para “{query}”.
            </p>
          )}
          {groups.map(([group, cmds]) => (
            <div key={group} className="mb-1">
              <p className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground/70">
                {group}
              </p>
              {cmds.map((c) => {
                runningIndex += 1;
                const idx = runningIndex;
                const Icon = c.icon;
                return (
                  <button
                    key={c.id}
                    onMouseEnter={() => setActive(idx)}
                    onClick={() => execute(c)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors",
                      active === idx ? "bg-accent text-foreground" : "text-muted-foreground"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="flex-1 text-foreground">{c.label}</span>
                    {active === idx && (
                      <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" />
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
