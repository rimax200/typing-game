export const PACE_DURATION_SECONDS: Record<"chill" | "turbo", number> = {
  chill: 60,
  turbo: 30,
};

// At 60 WPM average, 200 words covers 3.3 minutes — more than enough for
// either pace. This ensures the word pool never runs dry in a session.
export const WORD_COUNT = 200;
