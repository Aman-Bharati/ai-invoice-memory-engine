export function decayConfidence(c: number) {
  return Math.max(c - 0.02, 0);
}
