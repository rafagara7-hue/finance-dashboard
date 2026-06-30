"use client";

import * as React from "react";
import { Sidebar } from "./sidebar";
import { Topbar } from "./topbar";
import { MobileNav } from "./mobile-nav";
import { NotificationsPanel } from "./notifications-panel";
import { CommandPalette } from "./command-palette";
import { IntroLoader } from "./intro-loader";
import { LivingBackground } from "@/components/fx/living-background";
import { CursorGlow } from "@/components/fx/cursor-glow";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <LivingBackground />
      <CursorGlow />
      <IntroLoader />
      <MobileNav />
      <NotificationsPanel />
      <CommandPalette />

      <div className="flex min-h-screen">
        <Sidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <Topbar />
          <main className="flex-1 px-4 pb-16 pt-6 md:px-6 lg:px-8">
            <div className="mx-auto w-full max-w-[1480px]">{children}</div>
          </main>
        </div>
      </div>
    </>
  );
}
