// Só conversa com o servidor. Não sabe nada de React.
import { api } from "../../lib/api";
import type { Page } from "../../lib/types";
import type { GamesSearch } from "./search";
import type { Game, GameType } from "./types";

export async function fetchGames(params: GamesSearch, signal: AbortSignal) {
  const { data } = await api.get<Page<Game>>("/api/games", { params, signal });
  return data;
}

export async function fetchGame(id: string, signal: AbortSignal) {
  // O id vem da URL: encodeURIComponent impede que ele altere o caminho pedido.
  const { data } = await api.get<Game>(`/api/games/${encodeURIComponent(id)}`, { signal });
  return data;
}

export async function fetchGamesMeta(signal: AbortSignal) {
  const { data } = await api.get<{ types: GameType[]; providers: string[] }>("/api/games-meta", { signal });
  return data;
}
