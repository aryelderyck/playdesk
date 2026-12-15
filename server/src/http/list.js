// Regras comuns às duas listas: busca por nome, filtros opcionais e paginação.
import { parseOption, parsePositiveInt, parseSearch } from "./validate.js";

const PAGE_SIZE = 8;
const MAX_PAGE = 1000;

// "João" e "joao" passam a ser iguais: NFD separa a letra do acento, que é removido.
function normalize(text) {
  return text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
}

export function paginate(items, page) {
  const start = (page - 1) * PAGE_SIZE;
  return {
    items: items.slice(start, start + PAGE_SIZE),
    page,
    total: items.length,
    totalPages: Math.max(1, Math.ceil(items.length / PAGE_SIZE)),
  };
}

// filters descreve os filtros exatos aceitos: { campo: valoresPermitidos }.
export function buildList(items, query, filters) {
  const page = query.page === undefined ? 1 : parsePositiveInt(query.page, "page", MAX_PAGE);
  const search = normalize(parseSearch(query.search));
  const selected = Object.entries(filters)
    .map(([field, allowed]) => [field, parseOption(query[field], allowed, field)])
    .filter(([, value]) => value !== undefined);
  const matches = items.filter(
    (item) =>
      normalize(item.name).includes(search) && selected.every(([field, value]) => item[field] === value),
  );
  return paginate(matches, page);
}
