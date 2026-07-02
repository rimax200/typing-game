"use client";

import { useEffect, useState } from "react";
import WordReveal from "@/components/WordReveal";

const GREETINGS = [
  "Hi there!",          // English
  "Salut, ami!",        // French
  "Hola, amigo!",       // Spanish
  "Hallo, Freund!",     // German
  "Ciao, amico!",       // Italian
];

const HOLD_MS = 600;
const WORD_MS = 450;

function wordBoundaries(text: string): number[] {
  const boundaries: number[] = [];
  let i = 0;
  while (i < text.length) {
    while (i < text.length && text[i] !== " ") i++;
    if (i < text.length && text[i] === " ") i++;
    boundaries.push(i);
  }
  return boundaries;
}

export default function HelloLoop() {
  const [greetingIndex, setGreetingIndex] = useState(0);
  const [revealedCount, setRevealedCount] = useState(0);

  useEffect(() => {
    const text = GREETINGS[greetingIndex];
    const boundaries = wordBoundaries(text);
    let wordStep = 0;
    let wordTimer: ReturnType<typeof setTimeout>;
    let holdTimer: ReturnType<typeof setTimeout>;

    const revealNext = () => {
      if (wordStep < boundaries.length) {
        setRevealedCount(boundaries[wordStep]);
        wordStep++;
        wordTimer = setTimeout(revealNext, WORD_MS);
      } else {
        holdTimer = setTimeout(advance, HOLD_MS);
      }
    };

    const advance = () => {
      setRevealedCount(0);
      setGreetingIndex((prev) => (prev + 1) % GREETINGS.length);
    };

    wordTimer = setTimeout(revealNext, WORD_MS);

    return () => {
      clearTimeout(wordTimer);
      clearTimeout(holdTimer);
    };
  }, [greetingIndex]);

  return (
    <WordReveal
      text={GREETINGS[greetingIndex]}
      revealedCount={revealedCount}
    />
  );
}
