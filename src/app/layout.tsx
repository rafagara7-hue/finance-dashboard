import type { Metadata, Viewport } from "next";
import { fontMono, fontSans } from "@/lib/fonts";
import { Providers } from "@/components/providers/providers";
import { AppShell } from "@/components/shell/app-shell";
import { cn } from "@/lib/utils";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "NEXUS · Financial Intelligence",
    template: "%s · NEXUS",
  },
  description:
    "NEXUS — plataforma de inteligência financeira. Clareza absoluta sobre receita, lucro e fluxo de caixa em tempo real.",
  applicationName: "NEXUS",
  authors: [{ name: "NEXUS" }],
  keywords: ["dashboard", "financeiro", "fintech", "BI", "fluxo de caixa"],
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#07080c" },
    { media: "(prefers-color-scheme: light)", color: "#fafbfc" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen font-sans",
          fontSans.variable,
          fontMono.variable
        )}
      >
        <Providers>
          <AppShell>{children}</AppShell>
        </Providers>
      </body>
    </html>
  );
}
