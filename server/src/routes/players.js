import { Router, json } from "express";
import { RISK_LEVELS, players, withRisk } from "../data/players.js";
import { HttpError } from "../http/errors.js";
import { buildList } from "../http/list.js";
import { simulate } from "../http/simulate.js";
import { parseBonusAmount, parsePositiveInt } from "../http/validate.js";

export const playersRouter = Router();

playersRouter.get("/players", simulate, (req, res) => {
  const items = players.map(withRisk);
  res.json(buildList(items, req.query, { field: "risk", allowed: RISK_LEVELS }));
});

// O limite de 1kb impede que alguém envie um corpo enorme.
playersRouter.post("/players/:id/bonus", json({ limit: "1kb" }), (req, res) => {
  const id = parsePositiveInt(req.params.id, "id");
  const player = players.find((candidate) => candidate.id === id);
  if (!player) throw new HttpError(404, "Player not found");
  player.bonusTotal += parseBonusAmount(req.body?.amount);
  res.status(201).json(withRisk(player));
});
