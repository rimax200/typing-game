"use client";

import Image from "next/image";

export interface LeaderboardEntry {
  rank: number;
  username: string;
  score: number;
  country: string; // matches country ids used in CountryPicker: "nigeria", "usa", "uk", "canada", "ghana", "pakistan"
}

// Figma: Award 6 = rank 1 (gold), Award 5 = rank 2 (silver), Award 4 = rank 3 (bronze)
// Badge dimensions from Figma: rank1 w=67.19, ranks 2&3 w=73.24, all h=36
const RANK_BADGES: Record<number, { src: string; width: number; height: number }> = {
  1: { src: "/badge-rank1.svg", width: 67.19, height: 36 },
  2: { src: "/badge-rank2.svg", width: 73.24, height: 36 },
  3: { src: "/badge-rank3.svg", width: 73.24, height: 36 },
};

const COUNTRY_LABELS: Record<string, string> = {
  nigeria: "Nigeria",
  usa: "United States",
  uk: "United Kingdom",
  canada: "Canada",
  ghana: "Ghana",
  pakistan: "Pakistan",
};

// Figma: row bg #8882a0, padding 10px, border-radius 7px, height 56px
// Flag circle: 36×36, backdrop-blur 4.687px, border 1.338px white, border-radius 89.186px
// All text: white, SF Pro Rounded Semibold 24px, line-height 1.043

function FlagCircle({ country }: { country: string }) {
  return (
    <div
      style={{
        flexShrink: 0,
        width: 36,
        height: 36,
        borderRadius: 89.186,
        border: "1.338px solid #ffffff",
        backdropFilter: "blur(4.687px)",
        WebkitBackdropFilter: "blur(4.687px)",
        boxShadow:
          "4.687px 4.687px 15.098px 0px rgba(43,81,177,0.2), 0px 11.594px 21.405px 0px rgba(0,0,0,0.16)",
        overflow: "hidden",
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Image
        src={`/flags/${country}.svg`}
        alt={COUNTRY_LABELS[country] ?? country}
        width={32.87}
        height={32.87}
        style={{ display: "block", borderRadius: "50%" }}
        unoptimized
      />
    </div>
  );
}

// Figma: column header row — SF Pro Rounded Semibold 24px white, justify-between, height 25px
function TableHeader() {
  const textStyle: React.CSSProperties = {
    fontFamily: "var(--font-rounded)",
    fontSize: 24,
    fontWeight: 600,
    color: "#ffffff",
    lineHeight: 1.043,
    margin: 0,
    whiteSpace: "nowrap",
  };

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        width: "100%",
        height: 25,
      }}
    >
      {/* Rank col: width 113px from Figma */}
      <p style={{ ...textStyle, width: 113 }}>Rank</p>
      {/* User col: width 192px (content width from Figma data rows) */}
      <p style={{ ...textStyle, width: 192 }}>User</p>
      {/* Score col */}
      <p style={textStyle}>Score</p>
      {/* Location col */}
      <p style={textStyle}>Location</p>
    </div>
  );
}

function TableRow({ entry }: { entry: LeaderboardEntry }) {
  const badge = RANK_BADGES[entry.rank];
  const textStyle: React.CSSProperties = {
    fontFamily: "var(--font-rounded)",
    fontSize: 24,
    fontWeight: 600,
    color: "#ffffff",
    lineHeight: 1.043,
    margin: 0,
  };

  return (
    // Figma: bg #8882a0, padding 10px, border-radius 7px, row height 56px, justify-between
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        width: "100%",
        backgroundColor: "#8882a0",
        borderRadius: 7,
        padding: 10,
        height: 56,
        boxSizing: "border-box",
        flexShrink: 0,
      }}
    >
      {/* Rank cell: badge image for 1-3, plain number for 4+ */}
      {badge ? (
        <div style={{ flexShrink: 0, width: badge.width, height: badge.height, position: "relative" }}>
          <Image
            src={badge.src}
            alt={`Rank ${entry.rank}`}
            fill
            style={{ objectFit: "contain" }}
            unoptimized
          />
        </div>
      ) : (
        // Figma: rank number text at same x as badge (x=10), width 53
        <p style={{ ...textStyle, width: 53 }}>{entry.rank}</p>
      )}

      {/* Username — Figma: width 192px */}
      <p style={{ ...textStyle, width: 192 }}>{entry.username}</p>

      {/* Score */}
      <p style={{ ...textStyle, whiteSpace: "nowrap" }}>{entry.score}</p>

      {/* Flag */}
      <FlagCircle country={entry.country} />
    </div>
  );
}

interface LeaderboardTableProps {
  entries: LeaderboardEntry[];
}

export default function LeaderboardTable({ entries }: LeaderboardTableProps) {
  const top3 = entries.filter((e) => e.rank <= 3);
  const rest = entries.filter((e) => e.rank > 3);

  return (
    // Figma: inner content column width 635px, gap 29px between header and row sections
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 29,
        width: "100%",
      }}
    >
      <TableHeader />

      {/* Top-3 rows — Figma gap 11px between rows */}
      {top3.length > 0 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 11, width: "100%" }}>
          {top3.map((entry) => (
            <TableRow key={entry.rank} entry={entry} />
          ))}
        </div>
      )}

      {/* Ranks 4+ — Figma gap 11px between rows, 29px gap from top-3 section (handled by parent gap) */}
      {rest.length > 0 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 11, width: "100%" }}>
          {rest.map((entry) => (
            <TableRow key={entry.rank} entry={entry} />
          ))}
        </div>
      )}
    </div>
  );
}
