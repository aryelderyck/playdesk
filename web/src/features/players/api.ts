import { api } from "../../lib/api";
import type { Page } from "../../lib/types";
import type { PlayersSearch } from "./search";
import type { Player } from "./types";

export async function fetchPlayers(params: PlayersSearch, signal: AbortSignal) {
  const { data } = await api.get<Page<Player>>("/api/players", { params, signal });
  return data;
}

export async function sendBonus(playerId: number, amount: number) {
  const { data } = await api.post<Player>(`/api/players/${playerId}/bonus`, { amount });
  return data;
}
