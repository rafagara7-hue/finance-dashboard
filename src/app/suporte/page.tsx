import { LifeBuoy, MessageCircle, BookOpen, Mail } from "lucide-react";
import { Reveal } from "@/components/fx/reveal";
import { GlassCard } from "@/components/fx/glass-card";
import { SectionHeader } from "@/components/dashboard/shared";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Suporte" };

const CHANNELS = [
  { icon: MessageCircle, title: "Chat ao vivo", desc: "Resposta em até 2 minutos", cta: "Iniciar conversa" },
  { icon: Mail, title: "E-mail", desc: "suporte@nexus.finance", cta: "Enviar e-mail" },
  { icon: BookOpen, title: "Central de ajuda", desc: "Guias e tutoriais", cta: "Explorar artigos" },
];

const FAQ = [
  { q: "Como exporto meus relatórios?", a: "Use o botão Exportar no topo de qualquer painel para gerar PDF ou CSV." },
  { q: "Os dados são atualizados em tempo real?", a: "Sim. Entradas e saídas são sincronizadas continuamente com sua operação." },
  { q: "Posso convidar minha equipe?", a: "No plano Enterprise você adiciona membros ilimitados em Configurações › Equipe." },
];

export default function SuportePage() {
  return (
    <div className="space-y-6">
      <Reveal>
        <div className="grid gap-4 sm:grid-cols-3">
          {CHANNELS.map((c, i) => {
            const Icon = c.icon;
            return (
              <GlassCard key={i} className="flex h-full flex-col p-5">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand/12 text-brand">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-3 text-sm font-semibold">{c.title}</h3>
                <p className="mb-4 mt-1 flex-1 text-xs text-muted-foreground">{c.desc}</p>
                <Button variant="glass" size="sm" className="w-full">
                  {c.cta}
                </Button>
              </GlassCard>
            );
          })}
        </div>
      </Reveal>

      <Reveal delay={0.05}>
        <GlassCard className="p-5">
          <SectionHeader title="Perguntas frequentes" subtitle="As dúvidas mais comuns" icon={LifeBuoy} />
          <div className="divide-y divide-border/60">
            {FAQ.map((f, i) => (
              <div key={i} className="py-3">
                <p className="text-sm font-medium">{f.q}</p>
                <p className="mt-1 text-sm text-muted-foreground">{f.a}</p>
              </div>
            ))}
          </div>
        </GlassCard>
      </Reveal>
    </div>
  );
}
