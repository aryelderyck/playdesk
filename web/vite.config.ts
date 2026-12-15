import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Porta fixa: o CORS do servidor autoriza exatamente http://localhost:5173.
  server: { port: 5173, strictPort: true },
});
