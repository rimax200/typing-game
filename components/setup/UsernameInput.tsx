"use client";

import { useGameStore } from "@/store/useGameStore";

interface UsernameInputProps {
  interClassName: string;
}

export default function UsernameInput({ interClassName }: UsernameInputProps) {
  const username = useGameStore((s) => s.username);
  const setUsername = useGameStore((s) => s.setUsername);

  return (
    // Figma: label + pill input side-by-side, justify-between
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        width: "100%",
      }}
    >
      {/* Figma: SF Pro Rounded Semibold 24px #0e0e0e */}
      <label
        htmlFor="username"
        style={{
          fontFamily: "var(--font-rounded)",
          fontSize: 24,
          fontWeight: 600,
          color: "#0e0e0e",
          lineHeight: 1.043,
          whiteSpace: "nowrap",
        }}
      >
        Username
      </label>

      {/* Figma: width 237px, height 45px, rounded-[111.483px] pill,
          border 1.672px solid #cfe4ff, backdrop-blur, drop + box shadow */}
      <div
        style={{
          width: 237,
          height: 45,
          borderRadius: 111.483,
          border: "1.672px solid #cfe4ff",
          backdropFilter: "blur(5.859px)",
          WebkitBackdropFilter: "blur(5.859px)",
          boxShadow:
            "5.859px 5.859px 18.873px 0px rgba(43,81,177,0.2), 0px 14.493px 26.756px 0px rgba(0,0,0,0.16)",
          overflow: "hidden",
          position: "relative",
          flexShrink: 0,
        }}
      >
        {/* Inner frosted layer */}
        <div
          aria-hidden
          style={{
            position: "absolute",
            top: 3.33,
            left: 3.33,
            width: 226,
            height: 35,
            borderRadius: 111.483,
            border: "1.672px solid rgba(255,255,255,0.4)",
            background: "linear-gradient(90deg, #ffffff 0%, #ffffff 100%)",
            backdropFilter: "blur(6.689px)",
            WebkitBackdropFilter: "blur(6.689px)",
            boxShadow: "0px 35.675px 26.756px -17.837px rgba(0,0,0,0.4)",
            overflow: "hidden",
            pointerEvents: "none",
          }}
        />

        {/* Actual input — sits on top, transparent bg so the frosted layer shows through */}
        <input
          id="username"
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="e.g. @typingWizard"
          className={interClassName}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            background: "transparent",
            border: "none",
            outline: "none",
            // Figma: SF Pro Rounded Medium 18px #9797a0 for placeholder
            fontFamily: "var(--font-rounded)",
            fontSize: 18,
            fontWeight: 500,
            color: "var(--color-typed)",
            paddingLeft: 16,
            paddingRight: 16,
            boxSizing: "border-box",
          }}
        />
      </div>
    </div>
  );
}
