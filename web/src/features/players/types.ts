export const RISK_LABELS = {
  low: "Baixo",
  medium: "Médio",
  high: "Alto",
};

export type Risk = keyof typeof RISK_LABELS;

export interface Player {
  id: number;
  name: string;
  daysInactive: number;
  bonusTotal: number;
  risk: Risk;
}

// Mesmos limites do servidor. Aqui é conforto para quem usa; quem garante é o servidor.
export const MIN_BONUS = 1;
export const MAX_BONUS = 500;
