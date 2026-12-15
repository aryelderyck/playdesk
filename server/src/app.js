// Monta o Express. A ordem importa: CORS, rotas, 404 e, por último, erros.
import express from "express";
import { cors } from "./http/cors.js";
import { errorHandler, notFoundHandler } from "./http/errors.js";
import { gamesRouter } from "./routes/games.js";
import { playersRouter } from "./routes/players.js";

export function createApp({ corsOrigins }) {
  const app = express();
  app.disable("x-powered-by");
  app.use(cors(corsOrigins));
  app.use("/api", gamesRouter, playersRouter);
  app.use(notFoundHandler);
  app.use(errorHandler);
  return app;
}
