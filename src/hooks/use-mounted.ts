"use client";

import { useEffect, useState } from "react";

/** True only after first client paint — guards theme/portal/random UI from SSR mismatch. */
export function useMounted() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}
