"use client";

import { useEffect, useState } from "react";

interface Props {
  children: React.ReactNode;
}

export default function DesktopGate({ children }: Props) {
  // null = not yet measured (SSR / first paint). Render nothing until we know.
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    setIsMobile(mq.matches);

    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  if (isMobile) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-bg px-6">
        <p className="text-center text-base font-normal text-untyped">
          This game is designed for desktop and iPad.
        </p>
      </div>
    );
  }

  return <>{children}</>;
}
