"use client";

import * as React from "react";
import {
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
  motion,
} from "framer-motion";

interface AnimatedNumberProps {
  value: number;
  /** format the interpolated value to a string */
  format?: (v: number) => string;
  decimals?: number;
  className?: string;
  /** delay before the count begins (s) */
  delay?: number;
  duration?: number;
}

/**
 * Counts a number up from 0 to `value` once it scrolls into view.
 * Uses a spring for a natural, premium settle (no bounce).
 */
export function AnimatedNumber({
  value,
  format,
  decimals = 0,
  className,
  delay = 0,
  duration = 1.4,
}: AnimatedNumberProps) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, {
    duration: duration * 1000,
    bounce: 0,
  });

  const display = useTransform(spring, (latest) =>
    format
      ? format(latest)
      : latest.toLocaleString("pt-BR", {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        })
  );

  React.useEffect(() => {
    if (!inView) return;
    const t = setTimeout(() => motionValue.set(value), delay * 1000);
    return () => clearTimeout(t);
  }, [inView, value, delay, motionValue]);

  return (
    <motion.span ref={ref} className={className}>
      {display}
    </motion.span>
  );
}
