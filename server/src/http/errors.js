// Um erro que já sabe qual status HTTP deve virar.
export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export function notFoundHandler() {
  throw new HttpError(404, "Route not found");
}

// O Express reconhece um tratador de erros por ele ter quatro parâmetros.
export function errorHandler(error, _req, res, _next) {
  const status = error.status ?? 500;
  if (status >= 500) console.error(error);
  // Detalhes de erros internos ficam no log, nunca na resposta.
  res.status(status).json({ error: status >= 500 ? "Internal server error" : error.message });
}
