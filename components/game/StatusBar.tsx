"use client";

import Image from "next/image";
import { Geist } from "next/font/google";
import { useGameStore } from "@/store/useGameStore";

const geist = Geist({ subsets: ["latin"], weight: ["600"] });

interface StatusBarProps {
  liveWpm: number;
  liveAccuracy: number;
}

function accuracyColor(accuracy: number): string {
  if (accuracy >= 90) return "var(--color-accent-green)";
  if (accuracy >= 70) return "var(--color-accent-yellow)";
  return "var(--color-accent-red)";
}

export default function StatusBar({ liveWpm, liveAccuracy }: StatusBarProps) {
  const country = useGameStore((s) => s.country);
  const username = useGameStore((s) => s.username);

  return (
    // Container shell: 723×90px, 18px corner radius, #F5F5F5 fill, 2px white stroke
    <div
      style={{
        width: "100%",
        maxWidth: 723,
        height: 90,
        borderRadius: 18,
        backgroundColor: "var(--color-bar-fill)",
        border: "2px solid var(--color-bg)",
        boxShadow: "0px 322.547px 90.313px 0px rgba(0,0,0,0), 0px 206.43px 82.429px 0px rgba(0,0,0,0.01), 0px 116.117px 69.527px 0px rgba(0,0,0,0.05), 0px 51.607px 51.607px 0px rgba(0,0,0,0.09), 0px 12.902px 28.671px 0px rgba(0,0,0,0.1)",
        marginBottom: 40,
        flexShrink: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* pill content: 21px horizontal / 13px vertical padding; space-between distributes sections across the padded inner width */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
          paddingLeft: 21,
          paddingRight: 21,
          paddingTop: 13,
          paddingBottom: 13,
          boxSizing: "border-box",
        }}
      >
        {/* 1. User ID: flag (24px circle) + username */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
          {country && (
            <div
              style={{
                width: 24,
                height: 24,
                borderRadius: "50%",
                border: "0.892px solid #ffffff",
                overflow: "hidden",
                flexShrink: 0,
                position: "relative",
              }}
            >
              <Image
                src={`/flags/${country}.svg`}
                alt={country}
                width={24}
                height={24}
                style={{ borderRadius: "50%", display: "block" }}
                unoptimized
              />
            </div>
          )}
          <span
            style={{
              fontFamily: "var(--font-rounded)",
              fontSize: 24,
              fontWeight: 700,
              lineHeight: 1.043,
              color: "var(--color-untyped)",
              whiteSpace: "nowrap",
            }}
          >
            @{(() => { const u = username || "player"; return u.length > 12 ? u.slice(0, 12) + "..." : u; })()}
          </span>
        </div>

        {/* 2. Live WPM: speedometer icon (34px) + number */}
        <div style={{ display: "flex", alignItems: "center", gap: 3, flexShrink: 0 }}>
          <Image
            src="/speedometer.svg"
            alt="WPM"
            width={34}
            height={34}
          />
          <span
            style={{
              fontFamily: "var(--font-rounded)",
              fontSize: 24,
              fontWeight: 700,
              lineHeight: 1.043,
              color: "var(--color-typed)",
              whiteSpace: "nowrap",
              width: "3ch",
              display: "inline-block",
              textAlign: "left",
            }}
          >
            {liveWpm}
          </span>
        </div>

        {/* 3. Accuracy pill */}
        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            gap: 23.91,
            height: 65,
            paddingLeft: 27.166,
            paddingRight: 27.166,
            paddingTop: 16.817,
            paddingBottom: 16.817,
            borderRadius: 39.109,
            overflow: "hidden",
            flexShrink: 0,
            transition: "background-color 0.2s ease",
          }}
        >
          {/* colored background layer */}
          <div
            aria-hidden
            style={{
              position: "absolute",
              inset: 0,
              backgroundColor: accuracyColor(liveAccuracy),
              borderRadius: 39.109,
              transition: "background-color 0.2s ease",
            }}
          />
          {/* inner shadow overlay — matches Figma inset shadow spec */}
          <div
            aria-hidden
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: 39.109,
              pointerEvents: "none",
              boxShadow:
                "inset 0px 9.449px 4.725px 0px rgba(255,255,255,0.14), inset 0px -7.087px 0px 0px rgba(0,0,0,0.25)",
            }}
          />
          <span
            className={geist.className}
            style={{
              position: "relative",
              fontSize: 20.58,
              fontWeight: 600,
              lineHeight: 1.043,
              letterSpacing: "-0.4116px",
              whiteSpace: "nowrap",
              background: "linear-gradient(to bottom, #ffffff, rgba(255,255,255,0.7))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Accuracy
          </span>
          <span
            className={geist.className}
            style={{
              position: "relative",
              fontSize: 20.58,
              fontWeight: 600,
              lineHeight: 1.043,
              letterSpacing: "-0.4116px",
              whiteSpace: "nowrap",
              background: "linear-gradient(to bottom, #ffffff, rgba(255,255,255,0.7))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            {liveAccuracy}%
          </span>
        </div>
      </div>
    </div>
  );
}
