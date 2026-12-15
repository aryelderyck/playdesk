import { Button } from "./ui/button";

interface PaginationProps {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}

export function Pagination({ page, totalPages, onChange }: PaginationProps) {
  return (
    <nav aria-label="Paginação" className="flex items-center gap-3">
      {/* Math.min: se a URL pedir a página 99 de 5, "Anterior" volta para a 5. */}
      <Button variant="outline" disabled={page <= 1} onClick={() => onChange(Math.min(page - 1, totalPages))}>
        Anterior
      </Button>
      <span className="text-sm text-muted-foreground">
        Página {page} de {totalPages}
      </span>
      <Button variant="outline" disabled={page >= totalPages} onClick={() => onChange(page + 1)}>
        Próxima
      </Button>
    </nav>
  );
}
