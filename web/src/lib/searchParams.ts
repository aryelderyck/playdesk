// A URL é digitada por qualquer pessoa: cada parâmetro é validado antes do uso.
// Valor inválido vira undefined, que significa "usar o padrão".
export const MAX_SEARCH_LENGTH = 50;
const MAX_PAGE = 1000;

export const SIMULATE_MODES = { slow: "slow", error: "error", empty: "empty" };
export type SimulateMode = keyof typeof SIMULATE_MODES;

export function readPage(value: unknown) {
  const page = Number(value);
  return Number.isInteger(page) && page > 1 && page <= MAX_PAGE ? page : undefined;
}

export function readText(value: unknown) {
  // O router converte ?search=7 em número, por isso aceitamos os dois tipos.
  if (typeof value !== "string" && typeof value !== "number") return undefined;
  return String(value).trim().slice(0, MAX_SEARCH_LENGTH) || undefined;
}

export function readOption<T extends string>(value: unknown, options: Record<T, string>) {
  return typeof value === "string" && Object.hasOwn(options, value) ? (value as T) : undefined;
}
