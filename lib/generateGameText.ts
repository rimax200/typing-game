/** Unbiased Fisher-Yates in-place shuffle. */
function shuffle<T>(arr: T[]): T[] {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Returns a space-joined string of `count` words drawn from `pool` with no
 * two identical words adjacent. Repeats the shuffled pool as needed to fill
 * `count` without running out, fixing adjacency at the seam between copies.
 */
export function generateGameText(pool: string[], count: number): string {
  if (pool.length === 0) throw new Error("Word pool must not be empty.");

  const words: string[] = [];

  while (words.length < count) {
    const copy = shuffle([...pool]);

    // Fix seam: if the first word of this copy equals the last word already
    // appended, swap it with a different word in the copy.
    if (words.length > 0 && copy[0] === words[words.length - 1]) {
      const swapIdx = copy.findIndex((w) => w !== words[words.length - 1]);
      if (swapIdx > 0) {
        [copy[0], copy[swapIdx]] = [copy[swapIdx], copy[0]];
      }
    }

    words.push(...copy);
  }

  return words.slice(0, count).join(" ");
}
