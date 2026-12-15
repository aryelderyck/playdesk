export const TYPE_LABELS = {
  slot: "Slot",
  roulette: "Roleta",
  blackjack: "Blackjack",
  crash: "Crash",
};

export const VOLATILITY_LABELS = {
  low: "Baixa",
  medium: "Média",
  high: "Alta",
};

export type GameType = keyof typeof TYPE_LABELS;

export interface Game {
  id: number;
  name: string;
  type: GameType;
  provider: string;
  rtp: number;
  volatility: keyof typeof VOLATILITY_LABELS;
}
