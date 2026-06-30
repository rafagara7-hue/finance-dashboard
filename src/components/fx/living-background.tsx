"use client";

import * as React from "react";

/**
 * Ambient living background: slow aurora blobs in brand colors + a faint grid
 * and a vignette. Fixed behind all content. Pure CSS animation — cheap on GPU.
 */
export function LivingBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* base wash */}
      <div className="absolute inset-0 bg-background" />

      {/* aurora blobs */}
      <div className="absolute -left-[10%] -top-[15%] h-[55vh] w-[55vh] rounded-full bg-brand/20 blur-[120px] animate-aurora" />
      <div
        className="absolute right-[-12%] top-[8%] h-[48vh] w-[48vh] rounded-full bg-brand-2/20 blur-[120px] animate-aurora"
        style={{ animationDelay: "-7s", animationDuration: "26s" }}
      />
      <div
        className="absolute bottom-[-18%] left-[35%] h-[50vh] w-[50vh] rounded-full bg-info/10 blur-[130px] animate-aurora"
        style={{ animationDelay: "-13s", animationDuration: "30s" }}
      />

      {/* fine grid */}
      <div className="absolute inset-0 bg-grid-fade bg-[size:48px_48px] opacity-[0.12] mask-fade-b [background-position:center]" />

      {/* top vignette for depth */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_-10%,transparent_40%,hsl(var(--background))_92%)]" />
    </div>
  );
}
