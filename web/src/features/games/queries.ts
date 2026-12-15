// Liga a API ao TanStack Query, que cuida de cache, carregamento e erro.
// "signal" cancela a requisição antiga quando os filtros mudam (evita corrida).
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { fetchGame, fetchGames, fetchGamesMeta } from "./api";
import type { GamesSearch } from "./search";

export function useGames(search: GamesSearch) {
  return useQuery({
    queryKey: ["games", "list", search],
    queryFn: ({ signal }) => fetchGames(search, signal),
    // Mantém a página atual na tela enquanto a próxima chega.
    placeholderData: keepPreviousData,
  });
}

export function useGame(id: string) {
  return useQuery({
    queryKey: ["games", "detail", id],
    queryFn: ({ signal }) => fetchGame(id, signal),
  });
}

export function useGamesMeta() {
  return useQuery({
    queryKey: ["games", "meta"],
    queryFn: ({ signal }) => fetchGamesMeta(signal),
    staleTime: Infinity,
  });
}
