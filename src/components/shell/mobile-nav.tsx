"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { navFooter, navSections } from "@/config/nav";
import { useUIStore } from "@/store/ui-store";
import { Logo } from "@/components/brand/logo";
import { ThemeToggle } from "@/components/fx/theme-toggle";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function MobileNav() {
  const pathname = usePathname();
  const { mobileNavOpen, setMobileNav } = useUIStore();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const all = [
    ...navSections,
    { title: "Conta", items: navFooter },
  ];

  return (
    <AnimatePresence>
      {mobileNavOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileNav(false)}
            className="absolute inset-0 bg-background/60 backdrop-blur-sm"
          />
          <motion.nav
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 36 }}
            className="absolute left-0 top-0 flex h-full w-[82%] max-w-xs flex-col glass-strong border-r border-border shadow-elevated"
          >
            <div className="flex h-16 items-center justify-between px-4">
              <Logo />
              <button
                onClick={() => setMobileNav(false)}
                className="grid h-9 w-9 place-items-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 space-y-5 overflow-y-auto px-3 py-4">
              {all.map((section) => (
                <div key={section.title}>
                  <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground/70">
                    {section.title}
                  </p>
                  <div className="space-y-1">
                    {section.items.map((item) => {
                      const Icon = item.icon;
                      const active = isActive(item.href);
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setMobileNav(false)}
                          className={cn(
                            "flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-colors",
                            active
                              ? "bg-brand/12 text-foreground ring-1 ring-inset ring-brand/25"
                              : "text-muted-foreground hover:bg-accent hover:text-foreground"
                          )}
                        >
                          <Icon className={cn("h-[18px] w-[18px]", active && "text-brand")} />
                          <span className="flex-1">{item.label}</span>
                          {"badge" in item && item.badge && (
                            <Badge variant="secondary" className="text-[10px]">
                              {item.badge}
                            </Badge>
                          )}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-2 border-t border-border/60 px-5 py-4">
              <ThemeToggle />
              <span className="text-sm text-muted-foreground">Alternar tema</span>
            </div>
          </motion.nav>
        </div>
      )}
    </AnimatePresence>
  );
}
