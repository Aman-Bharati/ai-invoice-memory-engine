export function decayConfidence(c) {
    return Math.max(c - 0.02, 0);
}
