"use client";

interface GameTimerProps {
  timeRemaining: number;
}

export default function GameTimer({ timeRemaining }: GameTimerProps) {
  return (
    <div
      style={{
        width: 65,
        height: 65,
        borderRadius: 161.031,
        border: "2.415px solid #ffffff",
        backdropFilter: "blur(8.462px)",
        WebkitBackdropFilter: "blur(8.462px)",
        boxShadow:
          "8.462px 8.462px 27.26px 0px rgba(43,81,177,0.2), 0px 20.934px 38.647px 0px rgba(0,0,0,0.16)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      <span
        style={{
          fontFamily: "var(--font-rounded)",
          fontSize: 24,
          fontWeight: 700,
          lineHeight: 1.043,
          color: timeRemaining <= 10 ? "var(--color-accent-red)" : "#9797a0",
          whiteSpace: "nowrap",
        }}
      >
        {timeRemaining}
      </span>
    </div>
  );
}
