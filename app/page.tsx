"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import { useGameStore } from "@/store/useGameStore";
import HelloLoop from "@/components/setup/HelloLoop";
import SetupCard from "@/components/setup/SetupCard";
import GameTypingView from "@/components/game/GameTypingView";
import ResultCard from "@/components/result/ResultCard";
import LeaderboardScreen from "@/components/leaderboard/LeaderboardScreen";
import { useBackgroundMusic } from "@/hooks/useBackgroundMusic";

type Screen = "setup" | "game" | "result" | "leaderboard";

/**
 * CSS dot-grid background covering the bottom half of the page.
 *
 * Extracted from public/dotbackground.svg:
 *   - dot radius:   1.8967px  → 2px (rounded)
 *   - dot spacing:  7.3721px center-to-center (9.26877 - 1.8967) → 7.37px
 *   - dot color:    #9797A0  (driven by --dot-color var so it stays swappable)
 *   - fade effect:  per-dot opacity variation in the SVG + group opacity 0.72.
 *     Replicated here via mask-image fade from transparent → opaque, covering
 *     the bottom 50% of the viewport (proportional, not hardcoded pixels).
 */
function DotLayer() {
  return (
    <div
      aria-hidden="true"
      className="dot-bg"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
}

const pageStyle: React.CSSProperties = {
  position: "relative",
  minHeight: "100vh",
  backgroundColor: "var(--color-bg)",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  gap: 40,
  padding: "48px 24px",
  zIndex: 1,
};

const gamePageStyle: React.CSSProperties = {
  position: "relative",
  minHeight: "100vh",
  maxHeight: "100dvh",
  maxWidth: "100vw",
  overflow: "hidden",
  backgroundColor: "var(--color-bg)",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  // Top-aligned so paddingTop in GameTypingView directly controls bar Y position.
  // No vertical centering — the game layout is pinned to the top of the viewport.
  justifyContent: "flex-start",
  padding: "0 24px",
  zIndex: 1,
};

export default function Home() {
  const [screen, setScreen] = useState<Screen>("setup");
  const [infoHovered, setInfoHovered] = useState(false);
  const [leaderboardHovered, setLeaderboardHovered] = useState(false);
  const pace = useGameStore((s) => s.pace);

  useBackgroundMusic(screen !== "game");

  const goToGame = useCallback(() => setScreen("game"), []);
  const goToResult = useCallback(() => setScreen("result"), []);
  const goToLeaderboard = useCallback(() => setScreen("leaderboard"), []);
  const goToSetup = useCallback(() => setScreen("setup"), []);

  if (screen === "leaderboard") {
    return <LeaderboardScreen onBack={goToSetup} />;
  }

  if (screen === "game") {
    return (
      <main style={gamePageStyle}>
        <DotLayer />
        <GameTypingView pace={pace} onFinished={goToResult} />
      </main>
    );
  }

  if (screen === "result") {
    return (
      <main style={pageStyle}>
        <DotLayer />
        <ResultCard onPlayAgain={goToSetup} />
      </main>
    );
  }

  return (
    <main style={{ ...pageStyle, position: "relative" }}>
      <DotLayer />
      {/* Leaderboard button */}
      <div
        style={{ position: "absolute", top: 41.5, left: 37 }}
        onMouseEnter={() => setLeaderboardHovered(true)}
        onMouseLeave={() => setLeaderboardHovered(false)}
      >
        <button
          type="button"
          aria-label="Leaderboard"
          onClick={goToLeaderboard}
          style={{
            width: 65,
            height: 65,
            borderRadius: 161.031,
            border: "2.415px solid #ffffff",
            backdropFilter: "blur(8.462px)",
            WebkitBackdropFilter: "blur(8.462px)",
            boxShadow:
              "8.462px 8.462px 27.26px 0px rgba(43,81,177,0.2), 0px 20.934px 38.647px 0px rgba(0,0,0,0.16)",
            background: "transparent",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 0,
          }}
        >
          <Image src="/icon-leaderboard.svg" alt="" width={39} height={39} />
        </button>

        {leaderboardHovered && (
          <div
            style={{
              position: "absolute",
              top: 75,
              left: 0,
              backgroundColor: "#ffffff",
              border: "2px solid #cfe4ff",
              borderRadius: 14,
              padding: "14px 20px",
              boxShadow:
                "0px 12.902px 28.671px 0px rgba(0,0,0,0.1), 0px 51.607px 51.607px 0px rgba(0,0,0,0.09)",
              whiteSpace: "nowrap",
              zIndex: 10,
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-rounded)",
                fontSize: 16,
                fontWeight: 600,
                color: "#0e0e0e",
                lineHeight: 1.2,
              }}
            >
              Leaderboard
            </span>
          </div>
        )}
      </div>

      {/* Info button + hover modal */}
      <div
        style={{ position: "absolute", top: 41.5, right: 37 }}
        onMouseEnter={() => setInfoHovered(true)}
        onMouseLeave={() => setInfoHovered(false)}
      >
        <button
          type="button"
          aria-label="Information"
          style={{
            width: 65,
            height: 65,
            borderRadius: 161.031,
            border: "2.415px solid #ffffff",
            backdropFilter: "blur(8.462px)",
            WebkitBackdropFilter: "blur(8.462px)",
            boxShadow:
              "8.462px 8.462px 27.26px 0px rgba(43,81,177,0.2), 0px 20.934px 38.647px 0px rgba(0,0,0,0.16)",
            background: "transparent",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 0,
          }}
        >
          <Image src="/icon-info.svg" alt="" width={39} height={39} />
        </button>

        {/* Hover modal — appears below-left of the button */}
        {infoHovered && (
          <div
            style={{
              position: "absolute",
              top: 75,
              right: 0,
              backgroundColor: "#ffffff",
              border: "2px solid #cfe4ff",
              borderRadius: 14,
              padding: "14px 20px",
              boxShadow:
                "0px 12.902px 28.671px 0px rgba(0,0,0,0.1), 0px 51.607px 51.607px 0px rgba(0,0,0,0.09)",
              whiteSpace: "nowrap",
              zIndex: 10,
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-rounded)",
                fontSize: 16,
                fontWeight: 600,
                color: "#0e0e0e",
                lineHeight: 1.2,
              }}
            >
              Game Guide
            </span>
          </div>
        )}
      </div>
      <HelloLoop />
      <SetupCard onStart={goToGame} />
    </main>
  );
}
