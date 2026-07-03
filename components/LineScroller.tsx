"use client";

import { motion } from "framer-motion";
import WordReveal from "./WordReveal";

export interface LineScrollerProps {
  /** Full text to chunk and reveal. */
  text: string;
  /** How many characters (from the start of `text`) have been revealed. */
  revealedCount: number;
  /** Absolute character index (same space as revealedCount) that should render red. */
  errorIndex?: number;
  /** Number of words per line. Default 5. */
  wordsPerLine?: number;
  className?: string;
}

interface Line {
  text: string;
  /** Absolute character index where this line starts within the full text. */
  startOffset: number;
}

function chunkIntoLines(text: string, wordsPerLine: number): Line[] {
  const words = text.split(" ");
  const lines: Line[] = [];
  let offset = 0;

  for (let i = 0; i < words.length; i += wordsPerLine) {
    const chunk = words.slice(i, i + wordsPerLine).join(" ");
    lines.push({ text: chunk, startOffset: offset });
    offset += chunk.length + (i + wordsPerLine < words.length ? 1 : 0);
  }

  return lines;
}

// Vertical space per line slot (px). Derived: 68px font × 1.1 line-height = 74.8 → 75px.
// Do not round arbitrarily — change the font size or line-height factor, then re-derive.
const LINE_HEIGHT = 75;

export default function LineScroller({
  text,
  revealedCount,
  errorIndex,
  wordsPerLine = 5,
  className,
}: LineScrollerProps) {
  const lines = chunkIntoLines(text, wordsPerLine);

  // Active line = furthest line whose startOffset has been reached.
  const activeIndex = Math.max(
    0,
    lines.findLastIndex((l) => revealedCount >= l.startOffset)
  );

  return (
    // Clip window: shows exactly 2 line slots.
    <div
     className={`relative w-full overflow-hidden ${className ?? ""}`}
      style={{ height: LINE_HEIGHT * 2 }}
    >
      {/*
        Film-strip: all lines stacked vertically, shifted up by activeIndex.
        When activeIndex increments, the whole strip slides up one LINE_HEIGHT.
      */}
      <motion.div
        animate={{ y: -activeIndex * LINE_HEIGHT }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        style={{ position: "absolute", top: 0, left: 0, right: 0 }}
      >
        {lines.map((line, idx) => {
          const lineRevealed = Math.min(
            Math.max(revealedCount - line.startOffset, 0),
            line.text.length
          );

          const lineEnd = line.startOffset + line.text.length;
          const lineErrorIndex =
            errorIndex !== undefined &&
            errorIndex >= line.startOffset &&
            errorIndex < lineEnd
              ? errorIndex - line.startOffset
              : undefined;

          // Only the active line and the one below are in the visible window.
          // Dim everything except the active line.
          const isActive = idx === activeIndex;
          const isNextPeek = idx === activeIndex + 1;
          const isVisible = isActive || isNextPeek;

          return (
            <div
              key={idx}
              style={{
                height: LINE_HEIGHT,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                opacity: isActive ? 1 : isNextPeek ? 0.35 : 0,
                // Keep non-visible lines out of accessibility tree.
                visibility: isVisible ? "visible" : "hidden",
              }}
            >
              <WordReveal
                text={line.text}
                revealedCount={lineRevealed}
                errorIndex={lineErrorIndex}
              />
            </div>
          );
        })}
      </motion.div>
    </div>
  );
}
