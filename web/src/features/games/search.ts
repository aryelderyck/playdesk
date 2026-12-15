// O que a tela de Jogos guarda na URL. A URL é o "estado" dos filtros:
// dá para copiar o link, atualizar a página e usar o botão voltar.
import { readOption, readPage, readText, SIMULATE_MODES, type SimulateMode } from "../../lib/searchParams";
import { TYPE_LABELS, type GameType } from "./types";

export interface GamesSearch {
  page?: number;
  search?: string;
  type?: GameType;
  provider?: string;
  simulate?: SimulateMode;
}

export function validateGamesSearch(raw: Record<string, unknown>): GamesSearch {
  return {
    page: readPage(raw.page),
    search: readText(raw.search),
    type: readOption(raw.type, TYPE_LABELS),
    // A lista de provedores vem do servidor, que é quem valida o valor.
    provider: readText(raw.provider),
    simulate: readOption(raw.simulate, SIMULATE_MODES),
  };
}
