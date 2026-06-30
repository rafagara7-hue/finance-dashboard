"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Bell, Menu, Search } from "lucide-react";
import { navFooter, navSections } from "@/config/nav";
import { useUIStore } from "@/store/ui-store";
import { useNotifications } from "@/store/notifications-store";
import { useMounted } from "@/hooks/use-mounted";
import { AnimatedSearch } from "./animated-search";
import { Magnetic } from "@/components/fx/magnetic";
import {
  Avatar,
  AvatarFallback,
} from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

const TITLES: Record<string, { title: string; subtitle: string }> = {
  "/": { title: "Visão geral", subtitle: "Pulso financeiro em tempo real" },
  "/fluxo-de-caixa": { title: "Fluxo de caixa", subtitle: "Entradas, saídas e saldo projetado" },
  "/faturamento": { title: "Faturamento", subtitle: "Receita mensal, diária e anual" },
  "/faturas": { title: "Faturas", subtitle: "Cobranças, status e recebimentos" },
  "/clientes": { title: "Clientes", subtitle: "Carteira e receita por conta" },
  "/categorias": { title: "Categorias", subtitle: "Receitas e despesas por segmento" },
  "/calendario": { title: "Calendário", subtitle: "Agenda financeira do mês" },
  "/configuracoes": { title: "Configurações", subtitle: "Preferências da conta" },
  "/suporte": { title: "Suporte", subtitle: "Central de ajuda NEXUS" },
};

export function Topbar() {
  const pathname = usePathname();
  const { setMobileNav, toggleCommand, setNotificationsOpen } = useUIStore();
  const unread = useNotifications((s) => s.items.filter((n) => !n.read).length);
  const mounted = useMounted();

  const meta = TITLES[pathname] ?? {
    title: navSections
      .flatMap((s) => s.items)
      .concat(navFooter)
      .find((i) => i.href === pathname)?.label ?? "NEXUS",
    subtitle: "Financial Intelligence",
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur-xl">
      <div className="flex h-16 items-center gap-3 px-4 md:px-6">
        <button
          onClick={() => setMobileNav(true)}
          className="grid h-9 w-9 place-items-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground lg:hidden"
          aria-label="Abrir menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="min-w-0 flex-1">
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="truncate text-base font-semibold tracking-tight md:text-lg">
              {meta.title}
            </h1>
            <p className="hidden truncate text-xs text-muted-foreground sm:block">
              {meta.subtitle}
            </p>
          </motion.div>
        </div>

        <AnimatedSearch />

        <button
          onClick={toggleCommand}
          className="grid h-9 w-9 place-items-center rounded-lg border border-border bg-secondary/40 text-muted-foreground hover:bg-accent hover:text-foreground sm:hidden"
          aria-label="Buscar"
        >
          <Search className="h-4 w-4" />
        </button>

        <Magnetic strength={0.25}>
          <button
            onClick={() => setNotificationsOpen(true)}
            className="relative grid h-9 w-9 place-items-center rounded-lg border border-border bg-secondary/40 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            aria-label="Notificações"
          >
            <Bell className="h-[18px] w-[18px]" />
            {mounted && unread > 0 && (
              <span className="absolute -right-1 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-brand-gradient px-1 text-[10px] font-semibold text-primary-foreground">
                {unread}
              </span>
            )}
            <span className="absolute inset-0 -z-10 rounded-lg bg-brand/0 transition-colors" />
          </button>
        </Magnetic>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-2 rounded-lg border border-border bg-secondary/40 p-0.5 pr-2 transition-colors hover:bg-accent">
              <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-brand-gradient text-[11px] text-primary-foreground">
                  MQ
                </AvatarFallback>
              </Avatar>
              <span className="hidden text-left text-xs leading-tight md:block">
                <span className="block font-medium text-foreground">Marina Quintela</span>
                <span className="block text-muted-foreground">CFO</span>
              </span>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>Marina Quintela</DropdownMenuLabel>
            <p className="px-2.5 pb-1.5 text-xs text-muted-foreground">
              marina@nexus.finance
            </p>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Perfil</DropdownMenuItem>
            <DropdownMenuItem>Faturamento</DropdownMenuItem>
            <DropdownMenuItem>Equipe</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-destructive">Sair</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
