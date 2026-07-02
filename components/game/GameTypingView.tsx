"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import LineScroller from "@/components/LineScroller";
import { Keyboard } from "@/components/ui/keyboard";
import StatusBar from "@/components/game/StatusBar";
import GameTimer from "@/components/game/GameTimer";
import { useTypingGame } from "@/hooks/useTypingGame";
import type { Pace } from "@/store/useGameStore";

// Must match LineScroller's LINE_HEIGHT constant.
// Derived: 68px font × 1.1 line-height = 74.8 → 75px.
const LINE_HEIGHT = 75;
// Must match LineScroller's default wordsPerLine (5).
const WORDS_PER_LINE = 5;

function getActiveLine(
  text: string,
  typedIndex: number
): { lineText: string; charOffset: number } {
  const words = text.split(" ");
  let offset = 0;

  for (let i = 0; i < words.length; i += WORDS_PER_LINE) {
    const chunk = words.slice(i, i + WORDS_PER_LINE).join(" ");
    const chunkEnd = offset + chunk.length;
    if (typedIndex <= chunkEnd) {
      return { lineText: chunk, charOffset: typedIndex - offset };
    }
    offset += chunk.length + (i + WORDS_PER_LINE < words.length ? 1 : 0);
  }

  return { lineText: "", charOffset: 0 };
}

/*
  KeyboardScaler measures its container and the Keyboard's natural rendered
  size, then applies transform: scale() so the keyboard fills the box exactly.
  This handles the Keyboard component's internal responsive zoom classes
  ([zoom:0.8] sm:[zoom:1.25] … xl:[zoom:2]) without fighting them with a
  static counter-zoom that breaks at other viewport widths.
*/
function KeyboardScaler({
  marginTop,
  maxWidthPercent,
  onKeyClick,
}: {
  marginTop: number;
  maxWidthPercent: string;
  onKeyClick: (keyCode: string) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const keyboardRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const container = containerRef.current;
    const keyboard = keyboardRef.current;
    if (!container || !keyboard) return;

    function recalculate() {
      if (!container || !keyboard) return;
      const containerW = container.getBoundingClientRect().width;
      const keyboardW = keyboard.getBoundingClientRect().width;
      if (keyboardW > 0) {
        setScale(containerW / keyboardW);
      }
    }

    recalculate();
    const ro = new ResizeObserver(recalculate);
    ro.observe(container);
    ro.observe(keyboard);
    return () => ro.disconnect();
  }, []);

  // The outer container establishes the box (proportional to the 1440px frame).
  // overflow: hidden prevents the pre-scaled keyboard from causing page scroll
  // during the brief moment before the first ResizeObserver measurement fires.
  return (
    <div
      ref={containerRef}
      style={{
        marginTop,
        width: "100%",
        maxWidth: maxWidthPercent,
        aspectRatio: "1000 / 445",
        marginLeft: "auto",
        marginRight: "auto",
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/*
        transform-origin: top left so the keyboard scales from its own top-left
        corner into the container. The wrapper is sized to the SCALED dimensions
        so it doesn't reserve invisible space that could still cause overflow.
      */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          transformOrigin: "top left",
          transform: `scale(${scale})`,
        }}
      >
        <div ref={keyboardRef} style={{ display: "inline-block" }}>
          <Keyboard onKeyClick={onKeyClick} />
        </div>
      </div>
    </div>
  );
}

interface GameTypingViewProps {
  pace: Pace;
  onFinished: () => void;
}

export default function GameTypingView({ pace, onFinished }: GameTypingViewProps) {
  const {
    text,
    typedIndex,
    isError,
    isFinished,
    inputRef,
    focusInput,
    handleInput,
    liveWpm,
    liveAccuracy,
    timeRemaining,
  } = useTypingGame(pace);

  useEffect(() => {
    if (isFinished) onFinished();
  }, [isFinished, onFinished]);

  useEffect(() => {
    focusInput();
  }, [focusInput]);

  // Map a keyboard `code` string to the character it should type in-game.
  // Only codes that can appear in the game text need a mapping.
  // Returns "" for keys that are no-ops (modifiers, function keys, etc.).
  const handleVirtualKey = useCallback(
    (keyCode: string) => {
      let char = "";

      if (keyCode === "Space") {
        char = " ";
      } else if (keyCode === "Backspace") {
        char = ""; // empty → backspace path in handleInput
      } else if (keyCode.startsWith("Key")) {
        char = keyCode.slice(3).toLowerCase();
      } else if (keyCode.startsWith("Digit")) {
        char = keyCode.slice(5);
      } else {
        // No-op: modifier keys, function keys, arrows, etc.
        return;
      }

      // Feed through the same path as a real keystroke:
      // set the hidden input's value to `char`, call the handler, then clear.
      const input = inputRef.current;
      if (!input) return;
      input.value = char;
      handleInput({ target: input } as React.ChangeEvent<HTMLInputElement>);
      // handleInput always clears input.value itself, but re-focus ensures
      // the user can continue on the real keyboard immediately after a click.
      input.focus();
    },
    [handleInput, inputRef]
  );

  const { lineText, charOffset } = getActiveLine(text, typedIndex);
  const errorChar = lineText[charOffset] ?? "";
  const prefixSpaces = " ".repeat(charOffset);

  return (
    /*
      Shared 1440px container — matches the Figma artboard reference width.
      All child elements size as proportions of this container so they scale
      together at every viewport width, preserving Figma's relative proportions.
      Click anywhere to re-focus the hidden input.
    */
    <div
      style={{
        position: "relative",
        zIndex: 1,
        width: "100%",
        maxWidth: 1440,
        marginLeft: "auto",
        marginRight: "auto",
        cursor: "text",
      }}
      onClick={focusInput}
    >
      {/*
        Content column layout (all measurements from viewport top):
          paddingTop: 30    → bar top edge at 30px
          bar height: 90px  → bar bottom at 120px
          marginBottom: 40  → gap between bar and text
          text top:  30 + 90 + 40 = 160px from viewport top (matches Figma spec)
      */}
      {/* Timer: 37px from right wall, vertically centered with the status bar (top 30px, height 90px) */}
      <div
        style={{
          position: "absolute",
          top: 42.5,
          right: 37,
        }}
      >
        <GameTimer timeRemaining={timeRemaining} />
      </div>

      <div
        style={{
          paddingTop: 30,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <StatusBar liveWpm={liveWpm} liveAccuracy={liveAccuracy} />

        {/*
          Text area width: 900px measured on 1440px Figma frame → 900/1440 = 62.5%.
          max-width keeps it proportional; it won't exceed 900px on a 1440px screen.
        */}
        <div style={{ width: "100%", maxWidth: "62.5%", position: "relative" }}>
          {/* LineScroller: LINE_HEIGHT already encodes the 110% line-height */}
          <div style={{ position: "relative" }}>
            <LineScroller text={text} revealedCount={typedIndex} />

            {/* Error overlay — aligned to the scroller */}
            {isError && errorChar && (
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: LINE_HEIGHT,
                  display: "flex",
                  alignItems: "center",
                  pointerEvents: "none",
                  overflow: "hidden",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: 68,
                    fontWeight: 500,
                    lineHeight: 1,
                    letterSpacing: "-0.025em",
                    whiteSpace: "pre",
                    color: "transparent",
                  }}
                >
                  {prefixSpaces}
                  <span style={{ color: "var(--color-accent-red)" }}>
                    {errorChar}
                  </span>
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/*
        Keyboard gap math:
          text starts at:        160px
          2-line block height:   LINE_HEIGHT × 2 = 75 × 2 = 150px
          target keyboard top:   402px
          required gap:          402 - 160 - 150 = 92px
        Keyboard width: 1000px on 1440px Figma frame → 1000/1440 ≈ 69.4%.
      */}
      <KeyboardScaler marginTop={92} maxWidthPercent="69.4%" onKeyClick={handleVirtualKey} />

      {/* Hidden capture input */}
      <input
        ref={inputRef}
        onChange={handleInput}
        aria-label="Type here to play"
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck={false}
        style={{
          position: "absolute",
          opacity: 0,
          width: 1,
          height: 1,
          top: 0,
          left: 0,
          pointerEvents: "none",
        }}
      />
    </div>
  );
}
