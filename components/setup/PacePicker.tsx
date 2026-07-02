"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useGameStore, type Pace } from "@/store/useGameStore";

const MODES: { id: Pace; label: string; icon: string }[] = [
  { id: "chill", label: "Chill Mode", icon: "/icon-chill.svg" },
  { id: "turbo", label: "Turbo Mode", icon: "/icon-turbo.svg" },
];

interface PacePickerProps {
  interClassName: string;
}

export default function PacePicker({ interClassName }: PacePickerProps) {
  const pace = useGameStore((s) => s.pace);
  const setPace = useGameStore((s) => s.setPace);

  return (
    <div style={{ display: "flex", gap: 9.516, alignItems: "center", width: "100%" }}>
      {MODES.map(({ id, label, icon }) => {
        const selected = pace === id;
        const isTurbo = id === "turbo";

        const selectedColor = isTurbo ? "var(--color-accent-red)" : "var(--color-accent-blue)";
        const bgColor = selected ? selectedColor : "#ffffff";
        const textColor = selected ? "#ffffff" : "#000000";
        const insetShadow = selected
          ? "inset 0px 2.855px 0.952px 0px rgba(255,245,245,0.18), inset 0px 13.323px 24.647px 0px rgba(255,255,255,0.25)"
          : "inset 0px -8.565px 24.647px 0px rgba(0,0,0,0.06), inset 0px 8.565px 12.752px 0px rgba(255,255,255,0.67)";

        return (
          <motion.button
            key={id}
            type="button"
            aria-pressed={selected}
            onClick={() => setPace(id)}
            className={interClassName}
            // Spring-driven color/shadow transition — this is what gives the
            // "standard app" snappy-but-smooth feel, instead of a linear CSS fade.
            animate={{
              backgroundColor: bgColor,
              color: textColor,
              borderColor: selected ? "transparent" : "rgba(0,0,0,0.1)",
              boxShadow: selected
                ? "0px 322.547px 90.313px 0px rgba(0,0,0,0), 0px 206.43px 82.429px 0px rgba(0,0,0,0.01), 0px 116.117px 69.527px 0px rgba(0,0,0,0.05), 0px 51.607px 51.607px 0px rgba(0,0,0,0.09), 0px 12.902px 28.671px 0px rgba(0,0,0,0.1)"
                : "0px 322.547px 90.313px 0px rgba(0,0,0,0), 0px 206.43px 82.429px 0px rgba(0,0,0,0.01), 0px 116.117px 69.527px 0px rgba(0,0,0,0.05), 0px 51.607px 51.607px 0px rgba(0,0,0,0.09), 0px 12.902px 28.671px 0px rgba(0,0,0,0.1)",
            }}
            transition={{ type: "spring", stiffness: 400, damping: 32 }}
            whileTap={{ scale: 0.97 }}
            style={{
              position: "relative",
              flex: "1 0 0",
              minWidth: 0,
              paddingTop: 16.178,
              paddingBottom: 16.178,
              paddingLeft: 31.15,
              paddingRight: 31.15,
              borderRadius: 12.014,
              fontSize: 13.863,
              fontWeight: 600,
              letterSpacing: "-0.2773px",
              lineHeight: "normal",
              cursor: "pointer",
              borderWidth: 0.952,
              borderStyle: "solid",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 6.385,
              overflow: "hidden",
            }}
          >
            <motion.div
              animate={{
                // chill icon is black by default → invert to white when selected
                // turbo icon is white by default → crush to black when unselected
                filter: isTurbo
                  ? selected ? "brightness(1)" : "brightness(0)"
                  : selected ? "brightness(0) invert(1)" : "brightness(1)",
              }}
              transition={{ type: "spring", stiffness: 400, damping: 32 }}
              style={{ position: "relative", flexShrink: 0, display: "flex" }}
            >
              <Image src={icon} alt="" width={24} height={24} unoptimized />
            </motion.div>

            <span style={{ position: "relative" }}>{label}</span>

            <div
              aria-hidden
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: 12.014,
                pointerEvents: "none",
                boxShadow: insetShadow,
                transition: "box-shadow 0.2s ease",
              }}
            />
          </motion.button>
        );
      })}
    </div>
  );
}