import { readOption, readPage, readText, SIMULATE_MODES, type SimulateMode } from "../../lib/searchParams";
import { RISK_LABELS, type Risk } from "./types";

export interface PlayersSearch {
  page?: number;
  search?: string;
  risk?: Risk;
  simulate?: SimulateMode;
}

export function validatePlayersSearch(raw: Record<string, unknown>): PlayersSearch {
  return {
    page: readPage(raw.page),
    search: readText(raw.search),
    risk: readOption(raw.risk, RISK_LABELS),
    simulate: readOption(raw.simulate, SIMULATE_MODES),
  };
}
