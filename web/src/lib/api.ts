// Um único cliente HTTP: endereço e tempo limite definidos em um só lugar.
import axios, { isAxiosError } from "axios";

const REQUEST_TIMEOUT_MS = 10_000;

export const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3001";

export const api = axios.create({ baseURL: API_URL, timeout: REQUEST_TIMEOUT_MS });

// Erros 4xx são culpa do pedido: repetir a mesma requisição não adianta.
export function isClientError(error: unknown) {
  const status = isAxiosError(error) ? error.response?.status : undefined;
  return status !== undefined && status < 500;
}

export function describeError(error: unknown) {
  if (!isAxiosError(error)) return "Algo deu errado.";
  if (!error.response) return "Sem conexão com o servidor.";
  if (error.response.status === 404) return "Não encontrado.";
  if (isClientError(error)) return "Pedido inválido.";
  return "Erro no servidor. Tente novamente.";
}
