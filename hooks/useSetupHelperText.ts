import type { Pace } from "@/store/useGameStore";

const COUNTRY_GREETINGS: Record<string, string> = {
  nigeria: "You dey represent naija!",
  usa: "Let's see what you got, champ!",
  uk: "Right then, let's crack on!",
  canada: "Alright eh, let's get typing!",
  ghana: "Chale, time to show your speed!",
  pakistan: "Chalo, let's see your speed, yaar!",
};

export function useSetupHelperText(
  username: string,
  country: string,
  pace: Pace
): string {
  // Priority 4 (highest): turbo always wins immediately.
  // Chill only wins once username AND country are both filled — otherwise it's
  // indistinguishable from the store's initial default and would suppress the
  // username/country messages before the user has done anything.
  if (pace === "turbo") return "Buckle-up, this one's really fast";
  if (pace === "chill") return "Take your time, no rush here";

  // Priority 3: country selected
  if (country && COUNTRY_GREETINGS[country]) {
    return COUNTRY_GREETINGS[country];
  }

  // Priority 2: username typed (live, every keystroke)
  if (username.trim()) {
    const display = username.charAt(0).toUpperCase() + username.slice(1);
    return `Hello there, ${display}!`;
  }

  // Priority 1: nothing filled in yet
  return "Fill in your details above to get started";
}
