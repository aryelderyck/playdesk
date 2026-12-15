// Liga a conexão enquanto a tela existe e desliga quando ela sai.
import { useEffect, useState } from "react";
import { socket, type Activity } from "./socket";

// Limite da lista: sem ele, a memória cresceria para sempre.
const MAX_ACTIVITIES = 20;

export type ConnectionStatus = "connecting" | "online" | "reconnecting" | "offline";

export function useLiveFeed() {
  const [status, setStatus] = useState<ConnectionStatus>("connecting");
  const [activities, setActivities] = useState<Activity[]>([]);

  useEffect(() => {
    const handleConnect = () => setStatus("online");
    // socket.active diz se o próprio socket vai tentar reconectar.
    const handleDrop = () => setStatus(socket.active ? "reconnecting" : "offline");
    const handleAttempt = () => setStatus("reconnecting");
    const handleActivity = (activity: Activity) =>
      setActivities((previous) => [activity, ...previous].slice(0, MAX_ACTIVITIES));

    socket.on("connect", handleConnect);
    socket.on("disconnect", handleDrop);
    socket.on("connect_error", handleDrop);
    socket.on("activity", handleActivity);
    // Eventos de reconexão pertencem ao Manager (socket.io), não ao socket.
    socket.io.on("reconnect_attempt", handleAttempt);
    socket.connect();

    // Limpeza: remover os ouvintes evita eventos duplicados ao voltar para a tela.
    return () => {
      socket.off("connect", handleConnect);
      socket.off("disconnect", handleDrop);
      socket.off("connect_error", handleDrop);
      socket.off("activity", handleActivity);
      socket.io.off("reconnect_attempt", handleAttempt);
      socket.disconnect();
    };
  }, []);

  return { status, activities };
}
