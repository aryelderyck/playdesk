// Uma única conexão para o app. autoConnect: false faz a conexão começar
// só quando a tela Ao vivo é aberta, e não ao carregar o site.
import { io, type Socket } from "socket.io-client";
import { API_URL } from "../../lib/api";

export interface Activity {
  id: string;
  player: string;
  game: string;
  bet: number;
  win: number;
  at: string;
}

// Tipos dos eventos: o que o servidor envia e o que o cliente envia (nada).
interface ServerToClientEvents {
  activity: (activity: Activity) => void;
}

export const socket: Socket<ServerToClientEvents, Record<string, never>> = io(API_URL, {
  autoConnect: false,
});
