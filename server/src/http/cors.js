// CORS: o navegador só entrega a resposta a outro endereço (porta 5173 -> 3001)
// se o servidor autorizar aquela origem. Só autorizamos as da lista.
export function cors(allowedOrigins) {
  return (req, res, next) => {
    res.vary("Origin");
    const { origin } = req.headers;
    if (allowedOrigins.includes(origin)) {
      res.set("Access-Control-Allow-Origin", origin);
    }
    // "Preflight": antes de um POST com JSON, o navegador pergunta se pode.
    if (req.method === "OPTIONS") {
      res.set("Access-Control-Allow-Methods", "GET, POST");
      res.set("Access-Control-Allow-Headers", "Content-Type");
      return res.sendStatus(204);
    }
    next();
  };
}
