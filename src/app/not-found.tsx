import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { LogoMark } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="grid min-h-[70vh] place-items-center">
      <div className="text-center">
        <div className="mx-auto mb-6 grid h-16 w-16 place-items-center">
          <LogoMark className="h-12 w-12" />
        </div>
        <p className="font-mono text-sm text-brand">404</p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight">
          Página não encontrada
        </h1>
        <p className="mt-2 max-w-sm text-sm text-muted-foreground">
          O recurso que você procura não existe ou foi movido. Volte ao painel
          principal do NEXUS.
        </p>
        <Button asChild className="mt-6 gap-1.5">
          <Link href="/">
            <ArrowLeft className="h-4 w-4" />
            Voltar ao dashboard
          </Link>
        </Button>
      </div>
    </div>
  );
}
