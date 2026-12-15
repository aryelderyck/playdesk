// Ponto de entrada: só liga as peças e abre a porta.
import { createApp } from "./app.js";
import { config } from "./config.js";
import { createRealtime } from "./realtime.js";

const io = createRealtime(config.corsOrigins);

const server = createApp(config, io).listen(config.port, (error) => {
  if (error) throw error;
  console.log(`API listening on http://localhost:${config.port}`);
});

// HTTP e Socket.IO dividem a mesma porta.
io.attach(server);
