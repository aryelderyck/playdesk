import { getRouteApi } from "@tanstack/react-router";
import { PaginatedList } from "../../components/PaginatedList";
import { QueryState } from "../../components/QueryState";
import { SearchForm } from "../../components/SearchForm";
import { SelectFilter } from "../../components/SelectFilter";
import { readOption } from "../../lib/searchParams";
import { PlayerRow } from "./PlayerRow";
import { usePlayers } from "./queries";
import type { PlayersSearch } from "./search";
import { RISK_LABELS } from "./types";

const route = getRouteApi("/players");
const RISK_OPTIONS = Object.entries(RISK_LABELS).map(([value, label]) => ({ value, label }));

export function PlayersPage() {
  const search = route.useSearch();
  const navigate = route.useNavigate();
  const players = usePlayers(search);

  function updateSearch(changes: PlayersSearch) {
    void navigate({ search: (previous) => ({ ...previous, page: undefined, ...changes }) });
  }

  return (
    <section className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold">Jogadores</h1>
      <div className="flex flex-wrap gap-3">
        <SearchForm value={search.search ?? ""} onSearch={(term) => updateSearch({ search: term })} />
        <SelectFilter
          label="Risco"
          options={RISK_OPTIONS}
          selected={search.risk ?? ""}
          onSelect={(value) => updateSearch({ risk: readOption(value, RISK_LABELS) })}
        />
      </div>
      <QueryState query={players} isEmpty={(data) => data.total === 0}>
        {(data) => (
          <PaginatedList
            data={data}
            isStale={players.isPlaceholderData}
            className="flex flex-col gap-3"
            renderItem={(player) => <PlayerRow player={player} />}
            onPageChange={(page) => updateSearch({ page })}
          />
        )}
      </QueryState>
    </section>
  );
}
