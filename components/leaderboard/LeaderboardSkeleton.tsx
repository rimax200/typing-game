"use client";

// Matches the real table's layout exactly:
//   header row: 25px tall
//   data rows: 56px tall, gap 11px, border-radius 7px
//   column widths mirror TableHeader/TableRow in LeaderboardTable.tsx
// The shimmer class is defined in app/globals.css.

function SkeletonCell({ width, height = 16, borderRadius = 6 }: { width: number | string; height?: number; borderRadius?: number }) {
  return (
    <div
      className="skeleton-shimmer"
      style={{ width, height, borderRadius, flexShrink: 0 }}
    />
  );
}

function SkeletonRow() {
  return (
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
      {/* Rank col — width 53 for plain numbers, ~67 for badge; use 67 */}
      <SkeletonCell width={52} height={18} />
      {/* Username col — width 192 */}
      <SkeletonCell width={120} height={18} />
      {/* Score col */}
      <SkeletonCell width={60} height={18} />
      {/* Location / flag circle — 36×36 */}
      <SkeletonCell width={36} height={36} borderRadius={18} />
    </div>
  );
}

function SkeletonHeader() {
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
      <SkeletonCell width={60} height={14} />
      <SkeletonCell width={50} height={14} />
      <SkeletonCell width={50} height={14} />
      <SkeletonCell width={70} height={14} />
    </div>
  );
}

export default function LeaderboardSkeleton() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 29, width: "100%" }}>
      <SkeletonHeader />
      {/* Top-3 group */}
      <div style={{ display: "flex", flexDirection: "column", gap: 11, width: "100%" }}>
        {[0, 1, 2].map((i) => <SkeletonRow key={i} />)}
      </div>
      {/* Ranks 4–10 group */}
      <div style={{ display: "flex", flexDirection: "column", gap: 11, width: "100%" }}>
        {[3, 4, 5, 6, 7, 8, 9].map((i) => <SkeletonRow key={i} />)}
      </div>
    </div>
  );
}
