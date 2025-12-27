export function now() {
  return new Date().toISOString();
}

export function clamp(n: number, min = 0, max = 1) {
  return Math.max(min, Math.min(max, n));
}

export function nearDate(a: string, b: string) {
  const d1 = new Date(a).getTime();
  const d2 = new Date(b).getTime();
  return Math.abs(d1 - d2) <= 1000 * 60 * 60 * 24 * 5;
}
