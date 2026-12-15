// Lista + paginação, comum a Jogos e Jogadores.
import type { ReactNode } from "react";
import type { Page } from "../lib/types";
import { Pagination } from "./Pagination";

interface PaginatedListProps<Item> {
  data: Page<Item>;
  // true enquanto a página anterior ainda está na tela, esperando a nova.
  isStale: boolean;
  className: string;
  renderItem: (item: Item) => ReactNode;
  onPageChange: (page: number) => void;
}

export function PaginatedList<Item extends { id: number }>({
  data,
  isStale,
  className,
  renderItem,
  onPageChange,
}: PaginatedListProps<Item>) {
  return (
    <>
      {data.items.length === 0 && <p role="status">Esta página não tem itens.</p>}
      <ul className={`${className} ${isStale ? "opacity-60" : ""}`}>
        {data.items.map((item) => (
          <li key={item.id}>{renderItem(item)}</li>
        ))}
      </ul>
      <Pagination page={data.page} totalPages={data.totalPages} onChange={onPageChange} />
    </>
  );
}
