import { getRouteApi } from "@tanstack/react-router";
import { PaginatedList } from "../../components/PaginatedList";
import { QueryState } from "../../components/QueryState";
import { SearchForm } from "../../components/SearchForm";
import { SelectFilter } from "../../components/SelectFilter";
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
      <div className="flex flex-wrap gap-3">
        <SearchForm value={search.search ?? ""} onSearch={(term) => updateSearch({ search: term })} />
        <SelectFilter
          label="Tipo"
          options={(meta.data?.types ?? []).map((type) => ({ value: type, label: TYPE_LABELS[type] }))}
          selected={search.type ?? ""}
          onSelect={(value) => updateSearch({ type: readOption(value, TYPE_LABELS) })}
        />
        <SelectFilter
          label="Provedor"
          options={(meta.data?.providers ?? []).map((provider) => ({ value: provider, label: provider }))}
          selected={search.provider ?? ""}
          onSelect={(value) => updateSearch({ provider: value || undefined })}
        />
      </div>
      <QueryState query={games} isEmpty={(data) => data.total === 0}>
        {(data) => (
          <PaginatedList
            data={data}
            isStale={games.isPlaceholderData}
            className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
            renderItem={(game) => <GameCard game={game} />}
            onPageChange={(page) => updateSearch({ page })}
          />
        )}
      </QueryState>
    </section>
  );
}
