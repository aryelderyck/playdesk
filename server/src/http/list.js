// Regras comuns às duas listas: busca por nome, filtro opcional e paginação.
import { parseOption, parsePositiveInt, parseSearch } from "./validate.js";

const PAGE_SIZE = 8;
const MAX_PAGE = 1000;

export function paginate(items, page) {
  const start = (page - 1) * PAGE_SIZE;
  return {
    items: items.slice(start, start + PAGE_SIZE),
    page,
    total: items.length,
    totalPages: Math.max(1, Math.ceil(items.length / PAGE_SIZE)),
  };
}

export function buildList(items, query, { field, allowed }) {
  const page = query.page === undefined ? 1 : parsePositiveInt(query.page, "page", MAX_PAGE);
  const search = parseSearch(query.search);
  const option = parseOption(query[field], allowed, field);
  const matches = items.filter(
    (item) => item.name.toLowerCase().includes(search) && (!option || item[field] === option),
  );
  return paginate(matches, page);
}
