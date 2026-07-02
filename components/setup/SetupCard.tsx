"use client";

import { Inter } from "next/font/google";
import { useGameStore } from "@/store/useGameStore";
import CountryPicker from "./CountryPicker";
import PacePicker from "./PacePicker";
import UsernameInput from "./UsernameInput";
import { useSetupHelperText } from "@/hooks/useSetupHelperText";

const inter = Inter({ subsets: ["latin"], weight: ["600"] });

// Figma: SF Pro Rounded Semibold 24px #0e0e0e — used for all three section labels
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p
      style={{
        fontFamily: "var(--font-rounded)",
        fontSize: 24,
        fontWeight: 600,
        color: "#0e0e0e",
        lineHeight: 1.043,
        margin: 0,
        whiteSpace: "nowrap",
      }}
    >
      {children}
    </p>
  );
}

interface SetupCardProps {
  onStart: () => void;
}

export default function SetupCard({ onStart }: SetupCardProps) {
  const { pace, username, country } = useGameStore();
  const helperText = useSetupHelperText(username, country, pace);

  return (
    <div
      style={{
        position: "relative",
        zIndex: 1,
        // Figma: gradient top #f1f1f1 → bottom white
        background: "linear-gradient(180deg, var(--color-card-start) 0%, var(--color-card-end) 100%)",
        // Figma: 18.181px corner radius
        borderRadius: 18.181,
        // Figma: 2.15px white border
        border: "2.15px solid #ffffff",
        // Figma: content column width 421px; card has no explicit padding in Figma —
        // the content column is absolutely centered, so we use padding to approximate that centering.
        // The card itself is sized to fit its content; we keep maxWidth to constrain it.
        padding: "32px 36px",
        width: "100%",
        maxWidth: 493, // 421px content + 36px padding × 2
        // Figma: multi-layer drop shadow
        boxShadow: [
          "0px 322.547px 90.313px 0px rgba(0,0,0,0)",
          "0px 206.43px 82.429px 0px rgba(0,0,0,0.01)",
          "0px 116.117px 69.527px 0px rgba(0,0,0,0.05)",
          "0px 51.607px 51.607px 0px rgba(0,0,0,0.09)",
          "0px 12.902px 28.671px 0px rgba(0,0,0,0.1)",
        ].join(", "),
        display: "flex",
        flexDirection: "column",
        // Figma: top-level gap between title / sections block / CTA = 30px
        gap: 30,
        overflow: "hidden",
      }}
    >
      {/* Card title — Figma: SF Pro Display Semibold 33px #000000 tracking -0.66px */}
      <p
        style={{
          fontFamily: "var(--font-sans)",
          fontSize: 33,
          fontWeight: 600,
          color: "#000000",
          margin: 0,
          lineHeight: "normal",
          letterSpacing: "-0.66px",
          textAlign: "center",
        }}
      >
        Player Setup
      </p>

      {/* Three sections block — Figma: gap 29px between Username / Country / Pace */}
      <div style={{ display: "flex", flexDirection: "column", gap: 29 }}>

        {/* Username — Figma: label + pill input side-by-side (justify-between) */}
        <UsernameInput interClassName={inter.className} />

        {/* Country — Figma: label then flag row, gap 21px */}
        <div style={{ display: "flex", flexDirection: "column", gap: 21 }}>
          <SectionLabel>Where are You Playing From</SectionLabel>
          <CountryPicker />
        </div>

        {/* Pace — Figma: label then buttons, gap 21px */}
        <div style={{ display: "flex", flexDirection: "column", gap: 21 }}>
          <SectionLabel>Pick Your Pace</SectionLabel>
          <PacePicker interClassName={inter.className} />
        </div>

        {/* Helper text — Figma: SF Pro Rounded Medium 18px #9797a0, always visible (not gated) */}
        <p
          style={{
            fontFamily: "var(--font-rounded)",
            fontSize: 18,
            fontWeight: 500,
            color: "var(--color-untyped)",
            margin: 0,
            lineHeight: 1.043,
            whiteSpace: "nowrap",
          }}
        >
          {helperText}
        </p>
      </div>

      {/* Start Typing CTA — Figma: Inter SemiBold 13.863px white, bg #48b02c, rounded 12.014px,
          px 31.15px py 16.178px, drop-shadow, inset highlight */}
      <button
        type="button"
        onClick={onStart}
        className={inter.className}
        style={{
          position: "relative",
          backgroundColor: "var(--color-accent-green)",
          color: "#ffffff",
          border: "none",
          borderRadius: 12.014,
          paddingTop: 16.178,
          paddingBottom: 16.178,
          paddingLeft: 31.15,
          paddingRight: 31.15,
          fontSize: 13.863,
          fontWeight: 600,
          letterSpacing: "-0.2773px",
          lineHeight: "normal",
          cursor: "pointer",
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 9.242,
          filter: "drop-shadow(0px 7.613px 6.376px rgba(0,0,0,0.25))",
          transition: "opacity 0.15s ease",
          overflow: "hidden",
        }}
        onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.opacity = "0.88"; }}
        onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.opacity = "1"; }}
      >
        <span style={{ position: "relative" }}>Start Typing</span>
        {/* Figma inset highlight/shadow */}
        <div
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: 12.014,
            pointerEvents: "none",
            boxShadow:
              "inset 0px 2.855px 0.952px 0px rgba(255,245,245,0.18), inset 0px 13.323px 24.647px 0px rgba(255,255,255,0.25)",
          }}
        />
      </button>
    </div>
  );
}
