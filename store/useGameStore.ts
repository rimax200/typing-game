import { create } from "zustand";

export type Pace = "chill" | "turbo" | null;

export interface GameResult {
  rawWpm: number;
  accuracy: number;
  errors: number;
  score: number;
  totalChars: number;
}

interface GameState {
  username: string;
  country: string;
  pace: Pace;
  result: GameResult | null;

  setUsername: (username: string) => void;
  setCountry: (country: string) => void;
  setPace: (pace: Pace) => void;
  setResult: (result: GameResult) => void;
  resetResult: () => void;
}

export const useGameStore = create<GameState>()((set) => ({
  username: "",
  country: "",
  pace: null,
  result: null,

  setUsername: (username) => set({ username }),
  setCountry: (country) => set({ country }),
  setPace: (pace) => set({ pace }),
  setResult: (result) => set({ result }),
  resetResult: () => set({ result: null }),
}));
