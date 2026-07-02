import tiersData from "@/data/reportTiers.json";

export interface ReportTier {
  id: string;
  minWpm: number;
  maxWpm: number;
  minAccuracy: number;
  maxAccuracy: number;
  title: string;
  subtext: string;
}

const tiers: ReportTier[] = tiersData.tiers as ReportTier[];

export function getReportTier(wpm: number, accuracy: number): ReportTier {
  const match = tiers.find(
    (t) =>
      wpm >= t.minWpm &&
      wpm <= t.maxWpm &&
      accuracy >= t.minAccuracy &&
      accuracy <= t.maxAccuracy
  );

  if (match) return match;

  // Defensive fallback: find closest tier by WPM range only.
  const byWpm = tiers.filter((t) => wpm >= t.minWpm && wpm <= t.maxWpm);
  if (byWpm.length > 0) return byWpm[0];

  // Last resort: return the tier whose maxWpm is closest to the given wpm.
  return tiers.reduce((closest, t) =>
    Math.abs(t.maxWpm - wpm) < Math.abs(closest.maxWpm - wpm) ? t : closest
  );
}
