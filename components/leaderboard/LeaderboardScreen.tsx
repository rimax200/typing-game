"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import LeaderboardTable from "./LeaderboardTable";
import type { LeaderboardEntry } from "./LeaderboardTable";
import LeaderboardSkeleton from "./LeaderboardSkeleton";
import { supabase } from "@/lib/supabaseClient";

interface LeaderboardScreenProps {
  onBack: () => void;
}

export default function LeaderboardScreen({ onBack }: LeaderboardScreenProps) {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from("leaderboard")
      .select("username, country, score")
      .order("score", { ascending: false })
      .limit(10)
      .then(({ data, error }) => {
        if (error) {
          console.error("[leaderboard] fetch error:", error);
        } else if (data) {
          setEntries(
            data.map((row, i) => ({
              rank: i + 1,
              username: row.username as string,
              country: row.country as string,
              score: row.score as number,
            }))
          );
        }
        setLoading(false);
      });
  }, []);
  return (
    /*
      Page layout matches Figma frame 53:654 (1440×890).
      Full-viewport, vertically centered content, dot-bg layer behind.
    */
    <div
      style={{
        position: "relative",
        minHeight: "100vh",
        backgroundColor: "var(--color-bg)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 24,
        padding: "48px 24px",
      }}
    >
      {/* Dot background — same as Setup and Result screens */}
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

      {/*
        Back button — top-left, mirroring the Info button position on Setup (top: 41.5, left: 37).
        Not present in this Figma node; uses the same pill-button pattern as the leaderboard/info
        buttons on the Setup screen for visual consistency.
      */}
      <div style={{ position: "fixed", top: 41.5, left: 37, zIndex: 10 }}>
        <button
          type="button"
          aria-label="Back to Setup"
          onClick={onBack}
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
            transition: "opacity 0.15s ease",
          }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.opacity = "0.75"; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.opacity = "1"; }}
        >
          {/* Back arrow using a simple SVG — no new asset needed */}
          <svg
            width="22"
            height="22"
            viewBox="0 0 22 22"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            style={{ pointerEvents: "none" }}
          >
            <path
              d="M14 4L7 11L14 18"
              stroke="#1a1a2e"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      {/*
        Leaderboard card.
        Figma: frame 53:13340
          x=336, y=240 on 1440×890 artboard → centered horizontally, offset from top
          width=767, height=633 (card itself)
          background: linear-gradient(26.4145deg, rgb(116,93,144) 14.56%, rgb(51,52,72) 102.29%)
          border: 3px solid #8882a0
          border-radius: 18.181px
          box-shadow: multi-layer drop shadow (same values as SetupCard)
        Inner padding frame 53:13341: x=66, y=41 within card → padding-left/right 66px, padding-top 41px
        Inner content width: 635px
      */}
      {/*
        "Highest Ranking!" heading — Figma 53:13520.
        SF Pro Display Medium 68px, tracking -1.36px.
        "Highest " = black, "Ranking! " = #9797a0 (--color-untyped).
        Sits above the card on the page background.
      */}
      <p
        style={{
          fontFamily: "var(--font-sans)",
          fontSize: 68,
          fontWeight: 500,
          letterSpacing: "-1.36px",
          lineHeight: "normal",
          whiteSpace: "nowrap",
          margin: 0,
          flexShrink: 0,
        }}
      >
        <span style={{ color: "#000000" }}>Highest </span>
        <span style={{ color: "var(--color-untyped)" }}>Ranking!</span>
      </p>

      {/*
        Card: fixed 633px height (Figma spec). overflow: hidden clips to border-radius.
        Inner layout is a flex column — title is pinned, rows area scrolls.
      */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          maxWidth: 767,
          height: 633,
          borderRadius: 18.181,
          border: "3px solid #8882a0",
          background:
            "linear-gradient(26.4145deg, rgb(116,93,144) 14.56%, rgb(51,52,72) 102.29%)",
          boxShadow: [
            "0px 322.547px 90.313px 0px rgba(0,0,0,0)",
            "0px 206.43px 82.429px 0px rgba(0,0,0,0.01)",
            "0px 116.117px 69.527px 0px rgba(0,0,0,0.05)",
            "0px 51.607px 51.607px 0px rgba(0,0,0,0.09)",
            "0px 12.902px 28.671px 0px rgba(0,0,0,0.1)",
          ].join(", "),
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          padding: "41px 66px 0",
        }}
      >
        {/* Inner column constrained to 635px — Figma frame 53:13341 */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: "100%",
            maxWidth: 635,
            marginLeft: "auto",
            marginRight: "auto",
            flex: 1,
            minHeight: 0,
          }}
        >
          {/* Pinned title: trophy icon + "Leaderboard" — Figma 53:13342, h=46 */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
              height: 46,
              flexShrink: 0,
            }}
          >
            {/* Trophy cup: Figma 53:13343, w=30.74 h=46 */}
            <div style={{ width: 30.74, height: 46, position: "relative", flexShrink: 0 }}>
              <Image
                src="/icon-trophy.svg"
                alt=""
                fill
                style={{ objectFit: "contain" }}
                unoptimized
              />
            </div>
            {/* Figma: SF Pro Display Semibold 33px white tracking -0.66px */}
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: 33,
                fontWeight: 600,
                color: "#ffffff",
                letterSpacing: "-0.66px",
                lineHeight: "normal",
                margin: 0,
                whiteSpace: "nowrap",
              }}
            >
              Leaderboard
            </p>
          </div>

          {/* Scrollable table area — title stays pinned above */}
          <div
            className="lb-scroll"
            style={{
              flex: 1,
              minHeight: 0,
              overflowY: "auto",
              marginTop: 30,
              paddingBottom: 41,
              scrollbarWidth: "none",
            }}
          >
            {loading ? (
              <LeaderboardSkeleton />
            ) : entries.length === 0 ? (
              <p
                style={{
                  fontFamily: "var(--font-rounded)",
                  fontSize: 20,
                  fontWeight: 600,
                  color: "rgba(255,255,255,0.6)",
                  textAlign: "center",
                  margin: 0,
                  paddingTop: 40,
                }}
              >
                No scores yet. Play a game to be first!
              </p>
            ) : (
              <LeaderboardTable entries={entries} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
