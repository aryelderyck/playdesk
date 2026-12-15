// Query lê dados; mutation os altera.
import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchPlayers, sendBonus } from "./api";
import type { PlayersSearch } from "./search";

export function usePlayers(search: PlayersSearch) {
  return useQuery({
    queryKey: ["players", search],
    queryFn: ({ signal }) => fetchPlayers(search, signal),
    placeholderData: keepPreviousData,
  });
}

export function useSendBonus(playerId: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (amount: number) => sendBonus(playerId, amount),
    // Depois do bônus, os dados em cache estão velhos: peça de novo ao servidor.
    // Devolver a Promise mantém o botão desabilitado até a lista atualizar.
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["players"] }),
  });
}
