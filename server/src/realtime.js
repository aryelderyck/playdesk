// Tempo real: o servidor empurra eventos, sem o navegador precisar perguntar.
import { randomUUID } from "node:crypto";
import { Server } from "socket.io";
import { games } from "./data/games.js";
import { players } from "./data/players.js";

const FEED_INTERVAL_MS = 2000;
const MAX_MESSAGE_BYTES = 10_000;
const MAX_BET = 200;
const WIN_CHANCE = 0.4;
const WIN_MULTIPLIER = 2;

function pickRandom(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function createActivity() {
  const bet = 1 + Math.floor(Math.random() * MAX_BET);
  return {
    // UUID não se repete quando o servidor reinicia, ao contrário de um contador.
    id: randomUUID(),
    player: pickRandom(players).name,
    game: pickRandom(games).name,
    bet,
    win: Math.random() < WIN_CHANCE ? bet * WIN_MULTIPLIER : 0,
    at: new Date().toISOString(),
  };
}

export function createRealtime(allowedOrigins) {
  const io = new Server({
    serveClient: false,
    maxHttpBufferSize: MAX_MESSAGE_BYTES,
    cors: { origin: allowedOrigins },
    // A opção cors não vale para WebSocket, então a origem é conferida aqui também.
    allowRequest: (req, decide) => {
      const { origin } = req.headers;
      decide(null, !origin || allowedOrigins.includes(origin));
    },
  });

  // Um único timer para todos os clientes: não há o que vazar por conexão.
  setInterval(() => io.emit("activity", createActivity()), FEED_INTERVAL_MS);

  return io;
}
