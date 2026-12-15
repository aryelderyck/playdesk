// Formato de toda lista paginada que o servidor devolve.
export interface Page<Item> {
  items: Item[];
  page: number;
  total: number;
  totalPages: number;
}
