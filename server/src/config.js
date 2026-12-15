// Tudo que muda entre máquinas vem de variáveis de ambiente e é lido só aqui.
// Valor inválido derruba o servidor na partida, em vez de falhar mais tarde.
const DEFAULT_PORT = 3001;
const DEFAULT_ORIGINS = "http://localhost:5173";
const MAX_PORT = 65535;

function parsePort(value = DEFAULT_PORT) {
  const port = Number(value);
  if (!Number.isInteger(port) || port < 1 || port > MAX_PORT) {
    throw new Error(`PORT must be an integer between 1 and ${MAX_PORT}`);
  }
  return port;
}

// "http://a.com/, http://b.com" vira ["http://a.com", "http://b.com"].
function parseOrigins(value = DEFAULT_ORIGINS) {
  const origins = value
    .split(",")
    .map((origin) => origin.trim().replace(/\/$/, ""))
    .filter(Boolean);
  if (origins.length === 0 || origins.includes("*")) {
    throw new Error("CORS_ORIGINS must list explicit origins");
  }
  return origins;
}

export const config = {
  port: parsePort(process.env.PORT),
  corsOrigins: parseOrigins(process.env.CORS_ORIGINS),
  enableDevRoutes: process.env.ENABLE_DEV_ROUTES === "true",
};
