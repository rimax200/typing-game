"use client";

export interface WordRevealProps {
  /** The full string to render. Spaces are preserved. */
  text: string;
  /** Characters at index < revealedCount render as typed (black); rest are pending (gray). */
  revealedCount: number;
  className?: string;
}

export default function WordReveal({
  text,
  revealedCount,
  className,
}: WordRevealProps) {
  return (
    // Default: SF Pro Display Medium 68px per style guide. Override via className.
    <span
      className={
        className ??
        "font-sans text-[68px] font-medium leading-none tracking-tight"
      }
      // Preserve whitespace so spaces never collapse between characters.
      style={{ whiteSpace: "pre-wrap", wordBreak: "break-word" }}
    >
      {Array.from(text).map((char, i) => (
        <span
          key={i}
          className={i < revealedCount ? "text-typed" : "text-untyped"}
        >
          {char}
        </span>
      ))}
    </span>
  );
}
