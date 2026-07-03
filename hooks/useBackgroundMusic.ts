"use client";

import { useEffect, useRef } from "react";

let sharedAudio: HTMLAudioElement | null = null;
let hasInteracted = false;

function getSharedAudio(): HTMLAudioElement {
  if (!sharedAudio) {
    sharedAudio = new Audio("/music.m4a");
    sharedAudio.loop = true;
    sharedAudio.volume = 0.35;
  }
  return sharedAudio;
}

export function useBackgroundMusic(shouldPlay: boolean) {
  // Track whether we've registered the one-time first-click listener yet.
  const listenerAttachedRef = useRef(false);

  useEffect(() => {
    const audio = getSharedAudio();

    if (!listenerAttachedRef.current) {
      listenerAttachedRef.current = true;

      document.addEventListener(
        "click",
        function onFirstClick() {
          hasInteracted = true;
          // Only start playing if the current screen wants music.
          // shouldPlay is captured in this closure at the time the listener fires.
          if (shouldPlay) {
            audio.play().catch(() => {});
          }
        },
        { once: true }
      );
    }

    if (hasInteracted) {
      if (shouldPlay) {
        audio.play().catch(() => {});
      } else {
        audio.pause();
      }
    }
    // When !hasInteracted the first-click listener above handles the initial play.
  }, [shouldPlay]);
}
