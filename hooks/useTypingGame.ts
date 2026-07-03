"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import wordPool from "@/data/words.json";
import { generateGameText } from "@/lib/generateGameText";
import { PACE_DURATION_SECONDS, WORD_COUNT } from "@/lib/paceConfig";
import { useGameStore } from "@/store/useGameStore";
import type { Pace } from "@/store/useGameStore";
import { saveScoreToLeaderboard } from "@/lib/saveScoreToLeaderboard";
import { playTypeClick, playErrorSound } from "@/lib/typingSounds";

export interface TypingGameState {
  /** Full generated text for this session. */
  text: string;
  /** Characters confirmed correct so far — maps to LineScroller's revealedCount. */
  typedIndex: number;
  /** True when the character at typedIndex was just typed incorrectly. */
  isError: boolean;
  /** Seconds remaining on the countdown. */
  timeRemaining: number;
  /** True once the timer has reached 0. */
  isFinished: boolean;
  /** Ref to attach to the hidden capture <input>. */
  inputRef: React.RefObject<HTMLInputElement | null>;
  /** Call to explicitly focus the capture input (e.g. on mount or click). */
  focusInput: () => void;
  /** Wire to the hidden <input>'s onChange. */
  handleInput: (e: React.ChangeEvent<HTMLInputElement>) => void;
  /** Running WPM updated live during play; 0 before first keystroke. */
  liveWpm: number;
  /** Running accuracy updated live during play; 100 before first keystroke. */
  liveAccuracy: number;
}

export function useTypingGame(pace: Pace): TypingGameState {
  const setResult = useGameStore((s) => s.setResult);
  const username = useGameStore((s) => s.username);
  const country = useGameStore((s) => s.country);
  const duration = pace ? PACE_DURATION_SECONDS[pace] : 60;

  // Generated once on mount — stable for the whole session.
  const [text] = useState(() => generateGameText(wordPool, WORD_COUNT));

  const [typedIndex, setTypedIndex] = useState(0);
  const [isError, setIsError] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(duration);
  const [isFinished, setIsFinished] = useState(false);
  const [liveWpm, setLiveWpm] = useState(0);
  const [liveAccuracy, setLiveAccuracy] = useState(100);

  // Refs so timer callbacks always see current values without stale closures.
  const typedIndexRef = useRef(0);
  const errorsRef = useRef(0);
  const isErrorRef = useRef(false);
  const timerStartedRef = useRef(false);
  const timerIdRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startTimeRef = useRef<number>(0);
  const isFinishedRef = useRef(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const focusInput = useCallback(() => {
    inputRef.current?.focus();
  }, []);

  const finishGame = useCallback(() => {
    if (isFinishedRef.current) return;
    isFinishedRef.current = true;

    if (timerIdRef.current) {
      clearInterval(timerIdRef.current);
      timerIdRef.current = null;
    }

    const elapsedMs = Date.now() - startTimeRef.current;
    const elapsedMinutes = Math.max(elapsedMs / 60_000, 1 / 60);
    const correct = typedIndexRef.current;
    const errors = errorsRef.current;

    const rawWpm = Math.round(correct / 5 / elapsedMinutes);
    const accuracy =
      correct + errors === 0
        ? 100
        : Math.round((correct / (correct + errors)) * 100);

    // Score = rawWpm * (accuracy/100)^2
    // Quadratic accuracy penalty: a 90% accurate typist scores 81% of their
    // raw WPM, so pure speed with sloppy accuracy is meaningfully penalised.
    const score = Math.round(rawWpm * Math.pow(accuracy / 100, 2));

    setResult({ rawWpm, accuracy, errors, score, totalChars: correct + errors });
    setIsFinished(true);

    saveScoreToLeaderboard({
      username,
      country,
      score,
      wpm: rawWpm,
      accuracy,
    });
  }, [setResult, username, country]);

  const startTimer = useCallback(() => {
    if (timerStartedRef.current) return;
    timerStartedRef.current = true;
    startTimeRef.current = Date.now();

    timerIdRef.current = setInterval(() => {
      setTimeRemaining((prev: number) => {
        const next = prev - 1;
        if (next <= 0) {
          finishGame();
          return 0;
        }
        return next;
      });
    }, 1_000);
  }, [finishGame]);

  const handleInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (isFinishedRef.current) return;

      // The hidden input is always reset to "" after each event, so the new
      // value is exactly the one character just appended (or "" for backspace).
      const char = e.target.value.slice(-1);

      // Start the countdown on the very first keystroke.
      startTimer();

      if (char === "") {
        // Backspace: clear error state only — correct chars already confirmed.
        isErrorRef.current = false;
        setIsError(false);
        e.target.value = "";
        return;
      }

      const expected = text[typedIndexRef.current];
      if (char === expected) {
        typedIndexRef.current += 1;
        isErrorRef.current = false;
        setTypedIndex(typedIndexRef.current);
        setIsError(false);
        playTypeClick();
      } else {
        // Count one error per distinct mistake — do not re-count while the
        // user holds a wrong key (isErrorRef guards against onChange repeats).
        if (!isErrorRef.current) {
          errorsRef.current += 1;
          playErrorSound();
        }
        isErrorRef.current = true;
        setIsError(true);
      }

      // Recompute live WPM and accuracy on every keystroke using the same
      // formula as finishGame — just against elapsed time and counts so far.
      if (timerStartedRef.current && startTimeRef.current > 0) {
        const elapsedMs = Date.now() - startTimeRef.current;
        const elapsedMinutes = Math.max(elapsedMs / 60_000, 1 / 60);
        const correct = typedIndexRef.current;
        const errors = errorsRef.current;
        setLiveWpm(Math.round(correct / 5 / elapsedMinutes));
        setLiveAccuracy(
          correct + errors === 0
            ? 100
            : Math.round((correct / (correct + errors)) * 100)
        );
      }

      // Always clear the input so the next keystroke is a single-character delta.
      e.target.value = "";
    },
    [text, startTimer]
  );

  // Cleanup on unmount.
  useEffect(() => {
    return () => {
      if (timerIdRef.current) clearInterval(timerIdRef.current);
    };
  }, []);

  return {
    text,
    typedIndex,
    isError,
    timeRemaining,
    isFinished,
    inputRef,
    focusInput,
    handleInput,
    liveWpm,
    liveAccuracy,
  };
}
