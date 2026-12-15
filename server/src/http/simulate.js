// Força os estados de carregamento, erro e lista vazia, para você vê-los na tela.
import { setTimeout as delay } from "node:timers/promises";
import { HttpError } from "./errors.js";
import { paginate } from "./list.js";

const SLOW_DELAY_MS = 2000;

export async function simulate(req, res, next) {
  const mode = req.query.simulate;
  if (mode === "error") throw new HttpError(500, "Simulated error");
  if (mode === "empty") return res.json(paginate([], 1));
  if (mode === "slow") await delay(SLOW_DELAY_MS);
  next();
}
