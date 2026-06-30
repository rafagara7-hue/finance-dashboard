/**
 * Deterministic pseudo-random generator.
 * Same seed => same sequence on server and client — prevents hydration drift.
 */
export function mulberry32(seed: number) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Smooth, organic-looking series combining a trend, a seasonal wave and seeded noise. */
export function buildSeries(
  count: number,
  opts: {
    base: number;
    growth?: number;
    wave?: number;
    noise?: number;
    seed?: number;
  }
) {
  const { base, growth = 0.02, wave = 0.12, noise = 0.06, seed = 7 } = opts;
  const rng = mulberry32(seed);
  const out: number[] = [];
  for (let i = 0; i < count; i++) {
    const trend = base * (1 + growth * i);
    const seasonal = base * wave * Math.sin((i / count) * Math.PI * 2 + seed);
    const jitter = base * noise * (rng() - 0.5) * 2;
    out.push(Math.max(0, Math.round(trend + seasonal + jitter)));
  }
  return out;
}
