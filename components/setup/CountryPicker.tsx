"use client";

import Image from "next/image";
import { useGameStore } from "@/store/useGameStore";

const COUNTRIES = [
  { id: "nigeria", label: "Nigeria" },
  { id: "usa", label: "United States" },
  { id: "uk", label: "United Kingdom" },
  { id: "canada", label: "Canada" },
  { id: "ghana", label: "Ghana" },
  { id: "pakistan", label: "Pakistan" },
] as const;

export default function CountryPicker() {
  const country = useGameStore((s) => s.country);
  const setCountry = useGameStore((s) => s.setCountry);

  return (
    // Figma: gap 29px between flag items
    <div style={{ display: "flex", gap: 29, alignItems: "flex-start" }}>
      {COUNTRIES.map(({ id, label }) => {
        const selected = country === id;
        return (
          <button
            key={id}
            type="button"
            aria-label={label}
            aria-pressed={selected}
            onClick={() => setCountry(id)}
            style={{
              // Figma: 46px circle container, border 1.709px solid white, backdrop-blur 5.989px
              width: 46,
              height: 46,
              borderRadius: 113.96,
              border: selected
                ? "2px solid var(--color-accent-blue)"
                : "1.709px solid #ffffff",
              backdropFilter: "blur(5.989px)",
              WebkitBackdropFilter: "blur(5.989px)",
              // Figma: shadow on each flag container
              boxShadow: selected
                ? `5.989px 5.989px 19.292px 0px rgba(43,81,177,0.2), 0px 14.815px 27.35px 0px rgba(0,0,0,0.16), 0 0 0 2px var(--color-accent-blue)`
                : "5.989px 5.989px 19.292px 0px rgba(43,81,177,0.2), 0px 14.815px 27.35px 0px rgba(0,0,0,0.16)",
              overflow: "hidden",
              position: "relative",
              flexShrink: 0,
              cursor: "pointer",
              padding: 0,
              backgroundColor: "transparent",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "box-shadow 0.15s ease, border-color 0.15s ease",
            }}
          >
            {/* Figma: flag image 42px centered within 46px container */}
            <Image
              src={`/flags/${id}.svg`}
              alt={label}
              width={42}
              height={42}
              style={{ borderRadius: "50%", display: "block" }}
              unoptimized
            />
          </button>
        );
      })}
    </div>
  );
}
