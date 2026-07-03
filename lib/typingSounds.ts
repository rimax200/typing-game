// Each call creates a fresh Audio instance so fast typing can overlap
// multiple simultaneous plays of the same short sound, rather than
// cutting off or queueing — this matches how real mechanical keyboards
// sound when typing quickly (overlapping clicks, not clipped ones).

export function playTypeClick(): void {
  const audio = new Audio("/click.mp3");
  audio.volume = 0.4;
  audio.play().catch(() => {});
}

export function playErrorSound(): void {
  const audio = new Audio("/error.mp3");
  audio.volume = 0.4;
  audio.play().catch(() => {});
}
