// Tudo que vem do cliente é suspeito até passar por aqui.
// Na query string um valor pode chegar como array (?page=1&page=2), por isso o typeof.
import { HttpError } from "./errors.js";

const MAX_SEARCH_LENGTH = 50;
const MIN_BONUS = 1;
const MAX_BONUS = 500;

export function parsePositiveInt(value, name, max = Number.MAX_SAFE_INTEGER) {
  const number = typeof value === "string" && /^\d+$/.test(value) ? Number(value) : NaN;
  if (!(number >= 1 && number <= max)) {
    throw new HttpError(400, `${name} must be an integer between 1 and ${max}`);
  }
  return number;
}

export function parseSearch(value = "") {
  if (typeof value !== "string" || value.length > MAX_SEARCH_LENGTH) {
    throw new HttpError(400, `search must be a single text of at most ${MAX_SEARCH_LENGTH} characters`);
  }
  return value.trim().toLowerCase();
}

export function parseOption(value, allowed, name) {
  if (value === undefined) return undefined;
  if (!allowed.includes(value)) {
    throw new HttpError(400, `${name} must be one of: ${allowed.join(", ")}`);
  }
  return value;
}

// Number.isInteger já recusa NaN, Infinity, decimais e textos como "50".
export function parseBonusAmount(value) {
  if (!Number.isInteger(value) || value < MIN_BONUS || value > MAX_BONUS) {
    throw new HttpError(400, `amount must be an integer between ${MIN_BONUS} and ${MAX_BONUS}`);
  }
  return value;
}
