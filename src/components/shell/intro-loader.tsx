"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LogoMark } from "@/components/brand/logo";

/** Cinematic boot sequence — plays once per browser session. */
export function IntroLoader() {
  const [show, setShow] = React.useState(true);
  const [progress, setProgress] = React.useState(0);

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem("nexus-intro")) {
      setShow(false);
      return;
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const total = reduce ? 600 : 2100;
    const start = performance.now();

    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / total);
      // ease-out cubic
      setProgress(Math.round((1 - Math.pow(1 - t, 3)) * 100));
      if (t < 1) raf = requestAnimationFrame(tick);
      else {
        sessionStorage.setItem("nexus-intro", "1");
        setTimeout(() => setShow(false), 360);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
          exit={{ opacity: 0, filter: "blur(12px)" }}
          transition={{ duration: 0.6, ease: [0.7, 0, 0.3, 1] }}
        >
          {/* ambient glow */}
          <motion.div
            className="absolute h-72 w-72 rounded-full bg-brand/20 blur-[100px]"
            animate={{ scale: [1, 1.25, 1], opacity: [0.4, 0.7, 0.4] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          />

          <motion.div
            initial={{ scale: 0.6, opacity: 0, rotate: -12 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <LogoMark className="h-16 w-16" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.6 }}
            className="mt-6 text-center"
          >
            <h1 className="text-2xl font-semibold tracking-tight">
              NEXUS
            </h1>
            <p className="mt-1 text-xs uppercase tracking-[0.32em] text-muted-foreground">
              Financial Intelligence
            </p>
          </motion.div>

          {/* progress */}
          <div className="mt-10 h-[3px] w-56 overflow-hidden rounded-full bg-secondary">
            <motion.div
              className="h-full rounded-full bg-brand-gradient"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="mt-3 font-mono text-[11px] tabular text-muted-foreground">
            {progress}%
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
