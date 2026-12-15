import { getRouteApi } from "@tanstack/react-router";
import { ListFilters } from "../../components/ListFilters";
import { Pagination } from "../../components/Pagination";
import { QueryState } from "../../components/QueryState";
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
      <ListFilters
        search={search.search ?? ""}
        onSearch={(term) => updateSearch({ search: term })}
        selectLabel="Risco"
        options={RISK_OPTIONS}
        selected={search.risk ?? ""}
        onSelect={(value) => updateSearch({ risk: readOption(value, RISK_LABELS) })}
      />
      <QueryState query={players} isEmpty={(data) => data.total === 0}>
        {(data) => (
          <>
            <ul className={`flex flex-col gap-3 ${players.isPlaceholderData ? "opacity-60" : ""}`}>
              {data.items.map((player) => (
                <li key={player.id}>
                  <PlayerRow player={player} />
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
