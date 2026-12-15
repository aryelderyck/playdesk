// Os 4 estados de dados (carregando, erro, vazio, sucesso) em um só lugar.
// Nenhuma tela precisa repetir esses "ifs", e nenhuma esquece um deles.
import type { UseQueryResult } from "@tanstack/react-query";
import type { ReactNode } from "react";
import { describeError, isClientError } from "../lib/api";
import { Button } from "./ui/button";

interface QueryStateProps<Data> {
  query: UseQueryResult<Data>;
  isEmpty?: (data: Data) => boolean;
  children: (data: Data) => ReactNode;
}

export function QueryState<Data>({ query, isEmpty, children }: QueryStateProps<Data>) {
  if (query.isPending) return <p role="status">Carregando…</p>;

  if (query.isError) {
    return (
      <div role="alert" className="flex flex-col items-start gap-2 text-destructive">
        <p>{describeError(query.error)}</p>
        {!isClientError(query.error) && (
          <Button variant="outline" onClick={() => void query.refetch()}>
            Tentar novamente
          </Button>
        )}
      </div>
    );
  }

  if (isEmpty?.(query.data)) return <p role="status">Nada encontrado.</p>;

  return <>{children(query.data)}</>;
}
