// Só para desenvolvimento: simula uma queda de rede para testar a reconexão.
import { Router } from "express";

export function createDevRouter(io) {
  const router = Router();

  router.post("/kick", (_req, res) => {
    // Fecha o transporte (como uma queda). socket.disconnect() seria uma expulsão,
    // e nesse caso o cliente não tentaria reconectar sozinho.
    for (const socket of io.sockets.sockets.values()) socket.conn.close();
    res.sendStatus(204);
  });

  return router;
}
