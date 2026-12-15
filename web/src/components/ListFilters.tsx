// Barra de busca + um seletor. Serve para Jogos (tipo) e Jogadores (risco).
import { MAX_SEARCH_LENGTH } from "../lib/searchParams";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

interface ListFiltersProps {
  search: string;
  onSearch: (search: string | undefined) => void;
  selectLabel: string;
  options: { value: string; label: string }[];
  selected: string;
  onSelect: (value: string) => void;
}

export function ListFilters({
  search,
  onSearch,
  selectLabel,
  options,
  selected,
  onSelect,
}: ListFiltersProps) {
  return (
    <div className="flex flex-wrap gap-3">
      {/* key: quando a URL muda (botão voltar), o campo é recriado com o valor certo. */}
      <form
        key={search}
        role="search"
        className="flex gap-2"
        action={(formData) => onSearch(String(formData.get("search")).trim() || undefined)}
      >
        <Input
          type="search"
          name="search"
          aria-label="Buscar por nome"
          placeholder="Buscar por nome"
          defaultValue={search}
          maxLength={MAX_SEARCH_LENGTH}
        />
        <Button type="submit">Buscar</Button>
      </form>
      <select
        aria-label={selectLabel}
        className="rounded-md border border-border bg-card px-3 py-2 text-sm"
        value={selected}
        onChange={(event) => onSelect(event.target.value)}
      >
        <option value="">{selectLabel}: todos</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
