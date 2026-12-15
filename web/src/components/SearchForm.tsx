import { useEffect, useRef } from "react";
import { MAX_SEARCH_LENGTH } from "../lib/searchParams";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

interface SearchFormProps {
  value: string;
  onSearch: (search: string | undefined) => void;
}

export function SearchForm({ value, onSearch }: SearchFormProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  // Quando a URL muda (botão voltar), o campo acompanha sem ser recriado, e o foco fica onde está.
  useEffect(() => {
    if (inputRef.current) inputRef.current.value = value;
  }, [value]);

  return (
    <form
      role="search"
      className="flex gap-2"
      onSubmit={(event) => {
        event.preventDefault();
        const term = new FormData(event.currentTarget).get("search");
        onSearch(String(term).trim() || undefined);
      }}
    >
      <Input
        ref={inputRef}
        type="search"
        name="search"
        aria-label="Buscar por nome"
        placeholder="Buscar por nome"
        defaultValue={value}
        maxLength={MAX_SEARCH_LENGTH}
      />
      <Button type="submit">Buscar</Button>
    </form>
  );
}
