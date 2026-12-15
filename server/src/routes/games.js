import { Router } from "express";
import { GAME_TYPES, PROVIDERS, games } from "../data/games.js";
import { HttpError } from "../http/errors.js";
import { buildList } from "../http/list.js";
import { simulate } from "../http/simulate.js";
import { parsePositiveInt } from "../http/validate.js";

export const gamesRouter = Router();

gamesRouter.get("/games", simulate, (req, res) => {
  res.json(buildList(games, req.query, { type: GAME_TYPES, provider: PROVIDERS }));
});

gamesRouter.get("/games/:id", (req, res) => {
  const id = parsePositiveInt(req.params.id, "id");
  const game = games.find((candidate) => candidate.id === id);
  if (!game) throw new HttpError(404, "Game not found");
  res.json(game);
});

gamesRouter.get("/games-meta", (_req, res) => {
  res.json({ types: GAME_TYPES, providers: PROVIDERS });
});
