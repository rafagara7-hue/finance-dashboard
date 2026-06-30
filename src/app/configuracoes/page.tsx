"use client";

import * as React from "react";
import { Palette, Bell, ShieldCheck, User } from "lucide-react";
import { Reveal } from "@/components/fx/reveal";
import { GlassCard } from "@/components/fx/glass-card";
import { SectionHeader } from "@/components/dashboard/shared";
import { ThemeToggle } from "@/components/fx/theme-toggle";
import { Switch } from "@/components/ui/switch";

function Row({
  title,
  desc,
  children,
}: {
  title: string;
  desc: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-xl border border-border/60 bg-secondary/30 px-4 py-3">
      <div>
        <p className="text-sm font-medium">{title}</p>
        <p className="text-xs text-muted-foreground">{desc}</p>
      </div>
      {children}
    </div>
  );
}

export default function ConfiguracoesPage() {
  const [push, setPush] = React.useState(true);
  const [email, setEmail] = React.useState(true);
  const [weekly, setWeekly] = React.useState(false);
  const [twoFa, setTwoFa] = React.useState(true);

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Reveal>
        <GlassCard className="h-full p-5">
          <SectionHeader title="Aparência" subtitle="Tema e interface" icon={Palette} />
          <Row title="Tema da interface" desc="Alterne entre claro e escuro">
            <ThemeToggle />
          </Row>
        </GlassCard>
      </Reveal>

      <Reveal delay={0.05}>
        <GlassCard className="h-full p-5">
          <SectionHeader title="Notificações" subtitle="Como você quer ser avisado" icon={Bell} />
          <div className="space-y-2.5">
            <Row title="Push no app" desc="Pagamentos e alertas em tempo real">
              <Switch checked={push} onCheckedChange={setPush} />
            </Row>
            <Row title="E-mail" desc="Resumo diário de movimentações">
              <Switch checked={email} onCheckedChange={setEmail} />
            </Row>
            <Row title="Relatório semanal" desc="Toda segunda às 8h">
              <Switch checked={weekly} onCheckedChange={setWeekly} />
            </Row>
          </div>
        </GlassCard>
      </Reveal>

      <Reveal delay={0.1}>
        <GlassCard className="h-full p-5">
          <SectionHeader title="Segurança" subtitle="Proteja a sua conta" icon={ShieldCheck} />
          <Row title="Autenticação em 2 fatores" desc="Camada extra no login">
            <Switch checked={twoFa} onCheckedChange={setTwoFa} />
          </Row>
        </GlassCard>
      </Reveal>

      <Reveal delay={0.15}>
        <GlassCard className="h-full p-5">
          <SectionHeader title="Conta" subtitle="Seus dados" icon={User} />
          <div className="space-y-2.5 text-sm">
            <div className="flex justify-between rounded-xl border border-border/60 bg-secondary/30 px-4 py-3">
              <span className="text-muted-foreground">Nome</span>
              <span className="font-medium">Marina Quintela</span>
            </div>
            <div className="flex justify-between rounded-xl border border-border/60 bg-secondary/30 px-4 py-3">
              <span className="text-muted-foreground">E-mail</span>
              <span className="font-medium">marina@nexus.finance</span>
            </div>
            <div className="flex justify-between rounded-xl border border-border/60 bg-secondary/30 px-4 py-3">
              <span className="text-muted-foreground">Plano</span>
              <span className="font-medium text-brand">Enterprise</span>
            </div>
          </div>
        </GlassCard>
      </Reveal>
    </div>
  );
}
