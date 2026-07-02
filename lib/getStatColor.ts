export function getAccuracyColor(accuracy: number): string {
  if (accuracy >= 95) return "var(--color-accent-green)";
  if (accuracy >= 85) return "var(--color-accent-yellow)";
  return "var(--color-accent-red)";
}

export function getWpmColor(wpm: number): string {
  if (wpm >= 60) return "var(--color-accent-green)";
  if (wpm >= 30) return "var(--color-accent-yellow)";
  return "var(--color-accent-red)";
}

export function getErrorsColor(errors: number, totalChars: number): string {
  if (totalChars === 0) return "var(--color-accent-green)";
  const errorRate = (errors / totalChars) * 100;
  if (errorRate < 5) return "var(--color-accent-green)";
  if (errorRate <= 15) return "var(--color-accent-yellow)";
  return "var(--color-accent-red)";
}
