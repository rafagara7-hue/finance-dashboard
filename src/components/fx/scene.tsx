"use client";

import dynamic from "next/dynamic";
import * as React from "react";
import { ErrorBoundary } from "./error-boundary";

const HeroOrb = dynamic(() => import("./hero-orb"), {
  ssr: false,
  loading: () => <OrbFallback />,
});

/** Soft glowing orb used while the 3D scene loads, or if WebGL/3D fails. */
function OrbFallback() {
  return (
    <div className="grid h-full w-full place-items-center">
      <div className="relative h-32 w-32">
        <div className="absolute inset-0 animate-pulse-glow rounded-full bg-brand/30 blur-2xl" />
        <div className="absolute inset-4 animate-float rounded-full bg-gradient-to-br from-brand/60 to-brand-2/40 blur-md" />
        <div className="absolute inset-8 rounded-full bg-gradient-to-br from-brand to-brand-2 opacity-80" />
      </div>
    </div>
  );
}

/** Renders the 3D orb only on capable, motion-allowed devices; degrades gracefully. */
export function Scene({ className }: { className?: string }) {
  const [ok, setOk] = React.useState(false);

  React.useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wide = window.matchMedia("(min-width: 768px)").matches;
    setOk(!reduce && wide);
  }, []);

  if (!ok) return null;
  return (
    <div className={className}>
      <ErrorBoundary fallback={<OrbFallback />}>
        <HeroOrb />
      </ErrorBoundary>
    </div>
  );
}
