"use client";

import { Inter, Koulen } from "next/font/google";
import WordReveal from "@/components/WordReveal";
import { useGameStore } from "@/store/useGameStore";
import { getReportTier } from "@/lib/getReportTier";
import { getAccuracyColor, getWpmColor, getErrorsColor } from "@/lib/getStatColor";

const inter = Inter({ subsets: ["latin"], weight: ["600"] });
const koulen = Koulen({ subsets: ["latin"], weight: ["400"] });

const HEADING = "Your Performance";

interface ResultCardProps {
  onPlayAgain: () => void;
}

export default function ResultCard({ onPlayAgain }: ResultCardProps) {
  const result = useGameStore((s) => s.result);
  const resetResult = useGameStore((s) => s.resetResult);

  function handlePlayAgain() {
    resetResult();
    onPlayAgain();
  }

  if (!result) return null;

  const { score, rawWpm, accuracy, errors, totalChars } = result;
  const tier = getReportTier(rawWpm, accuracy);

  return (
    <div
      style={{
        position: "relative",
        zIndex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 40,
        width: "100%",
      }}
    >
      {/* Heading — same WordReveal treatment as before */}
      <WordReveal text={HEADING} revealedCount={HEADING.length} />

      {/* Card — 559px wide, white bg, #cfe4ff border 4.557px, radius 18.228px */}
      <div
        style={{
          position: "relative",
          width: "100%",
          maxWidth: 559,
          backgroundColor: "#ffffff",
          border: "4.557px solid #cfe4ff",
          borderRadius: 18.228,
          overflow: "hidden",
          paddingBottom: 25,
        }}
      >
        {/* Score container — 529×242px, #fafafa, radius 14.582px, 10.44px from top, centered */}
        <div
          style={{
            margin: "10.44px auto 0",
            width: 529,
            height: 242,
            backgroundColor: "#fafafa",
            borderRadius: 14.582,
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Score number — Koulen 164.51px, #49ae00, tracking -3.2902px */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: "translate(-50%, -50%)",
              width: 300,
              height: 189,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span
              className={koulen.className}
              style={{
                fontSize: 164.51,
                fontWeight: 400,
                lineHeight: "188.097px",
                letterSpacing: "-3.2902px",
                color: "var(--color-accent-green)",
                whiteSpace: "nowrap",
                textAlign: "center",
              }}
            >
              {score}
            </span>
          </div>
        </div>

        {/* Remark — left 32.81px, top 274.66px, width 496.71px, gap 10px */}
        <div
          style={{
            position: "absolute",
            left: 32.81,
            top: 274.66,
            width: 496.71,
            display: "flex",
            flexDirection: "column",
            gap: 10,
          }}
        >
          {/* Title — SF Pro Rounded Medium 27.342px, black, line-height 1.15 */}
          <p
            style={{
              fontFamily: "var(--font-rounded)",
              fontSize: 27.342,
              fontWeight: 500,
              lineHeight: 1.15,
              color: "#000000",
              margin: 0,
            }}
          >
            {tier.title}
          </p>
          {/* Subtext — SF Pro Display Regular 18.41px, #9797a0, line-height 1.62 */}
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 18.41,
              fontWeight: 400,
              lineHeight: 1.62,
              color: "var(--color-untyped)",
              margin: 0,
            }}
          >
            {tier.subtext}
          </p>
        </div>

        {/*
          Stats sit at top 392px from card top.
          Score container bottom = 10.44 + 242 = 252.44px.
          Gap = 392 - 252.44 = 139.56px → marginTop 140.
        */}
        <div style={{ marginTop: 140, paddingLeft: 25, paddingRight: 15 }}>
          {/* Match Stats — width 519px, gap 21px, height 102px */}
          <div style={{ display: "flex", gap: 21 }}>
            <StatTile label="Accuracy" value={`${accuracy}%`} color={getAccuracyColor(accuracy)} />
            <StatTile label="Raw WPM" value={String(rawWpm)} color={getWpmColor(rawWpm)} />
            <StatTile label="Errors" value={String(errors)} color={getErrorsColor(errors, totalChars)} />
          </div>

          {/* Try again button — 27px below stats (521 - 392 - 102 = 27) */}
          <div style={{ marginTop: 27 }}>
            <button
              type="button"
              onClick={handlePlayAgain}
              className={inter.className}
              style={{
                position: "relative",
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 9.242,
                paddingTop: 16.178,
                paddingBottom: 16.178,
                paddingLeft: 31.15,
                paddingRight: 31.15,
                borderRadius: 12.014,
                border: "none",
                backgroundColor: "var(--color-accent-green)",
                cursor: "pointer",
                filter: "drop-shadow(0px 7.613px 6.376px rgba(0,0,0,0.25))",
                overflow: "hidden",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.opacity = "0.88"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.opacity = "1"; }}
            >
              <span
                style={{
                  position: "relative",
                  fontSize: 13.863,
                  fontWeight: 600,
                  letterSpacing: "-0.2773px",
                  color: "#ffffff",
                  whiteSpace: "nowrap",
                  lineHeight: "normal",
                }}
              >
                Try again
              </span>
              {/* Inset highlight overlay */}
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
        </div>
      </div>
    </div>
  );
}

function StatTile({
  label,
  value,
  color,
}: {
  label: string;
  value: string;
  color: string;
}) {
  return (
    <div
      style={{
        flex: "1 0 0",
        display: "flex",
        flexDirection: "column",
        gap: 21,
        alignItems: "center",
      }}
    >
      {/* Tile — 159×62px equiv (flex fills width), radius 8.919px, border 1.672px rgba(255,255,255,0.4), #f7f7f7 backdrop-blur, shadow */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: 62,
          borderRadius: 8.919,
          border: "1.672px solid rgba(255,255,255,0.4)",
          overflow: "hidden",
          boxShadow: "0px 14.493px 26.756px -17.837px rgba(0,0,0,0.16)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: "#f7f7f7",
            backdropFilter: "blur(4.718px)",
            WebkitBackdropFilter: "blur(4.718px)",
            mixBlendMode: "luminosity",
            borderRadius: 8.919,
            pointerEvents: "none",
          }}
        />
        <span
          style={{
            position: "relative",
            fontFamily: "var(--font-rounded)",
            fontSize: 24.286,
            fontWeight: 700,
            letterSpacing: "-0.4857px",
            lineHeight: "normal",
            color,
            whiteSpace: "nowrap",
            textAlign: "center",
          }}
        >
          {value}
        </span>
      </div>
      {/* Label — SF Pro Rounded Semibold 18px, #0e0e0e */}
      <span
        style={{
          fontFamily: "var(--font-rounded)",
          fontSize: 18,
          fontWeight: 600,
          lineHeight: 1.043,
          color: "#0e0e0e",
          whiteSpace: "nowrap",
        }}
      >
        {label}
      </span>
    </div>
  );
}
