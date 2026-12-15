import { getRouteApi } from "@tanstack/react-router";
import { ListFilters } from "../../components/ListFilters";
import { Pagination } from "../../components/Pagination";
import { QueryState } from "../../components/QueryState";
import { readOption } from "../../lib/searchParams";
import { GameCard } from "./GameCard";
import { useGames, useGamesMeta } from "./queries";
import type { GamesSearch } from "./search";
import { TYPE_LABELS } from "./types";

// getRouteApi acessa a rota pelo caminho, sem importar o router (evita ciclo de imports).
const route = getRouteApi("/");

export function GamesPage() {
  const search = route.useSearch();
  const navigate = route.useNavigate();
  const games = useGames(search);
  const meta = useGamesMeta();

  function updateSearch(changes: GamesSearch) {
    // Mudar um filtro volta para a primeira página.
    void navigate({ search: (previous) => ({ ...previous, page: undefined, ...changes }) });
  }

  return (
    <section className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold">Jogos</h1>
      <ListFilters
        search={search.search ?? ""}
        onSearch={(term) => updateSearch({ search: term })}
        selectLabel="Tipo"
        options={(meta.data?.types ?? []).map((type) => ({ value: type, label: TYPE_LABELS[type] }))}
        selected={search.type ?? ""}
        onSelect={(value) => updateSearch({ type: readOption(value, TYPE_LABELS) })}
      />
      <QueryState query={games} isEmpty={(data) => data.total === 0}>
        {(data) => (
          <>
            <ul
              className={`grid gap-3 sm:grid-cols-2 lg:grid-cols-4 ${games.isPlaceholderData ? "opacity-60" : ""}`}
            >
              {data.items.map((game) => (
                <li key={game.id}>
                  <GameCard game={game} />
                </li>
              ))}
            </ul>
            <Pagination
              page={data.page}
              totalPages={data.totalPages}
              onChange={(page) => updateSearch({ page })}
            />
          </>
        )}
      </QueryState>
    </section>
  );
}
