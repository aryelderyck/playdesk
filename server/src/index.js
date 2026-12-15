// Ponto de entrada: só liga as peças e abre a porta.
import { createApp } from "./app.js";
import { config } from "./config.js";

createApp(config).listen(config.port, (error) => {
  if (error) throw error;
  console.log(`API listening on http://localhost:${config.port}`);
});
