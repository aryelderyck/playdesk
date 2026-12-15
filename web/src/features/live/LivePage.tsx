import { Card } from "../../components/ui/card";
import { formatCurrency } from "../../lib/format";
import { useLiveFeed, type ConnectionStatus } from "./useLiveFeed";

const STATUS_LABELS: Record<ConnectionStatus, string> = {
  connecting: "Conectando…",
  online: "Conectado",
  reconnecting: "Conexão perdida. Reconectando…",
  offline: "Desconectado. Recarregue a página.",
};

export function LivePage() {
  const { status, activities } = useLiveFeed();

  return (
    <section className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold">Ao vivo</h1>
      <p role="status" className={status === "online" ? "text-primary" : "text-destructive"}>
        {STATUS_LABELS[status]}
      </p>
      {activities.length === 0 ? (
        <p className="text-muted-foreground">Aguardando eventos…</p>
      ) : (
        <ul className="flex flex-col gap-2">
          {activities.map((activity) => (
            <li key={activity.id}>
              <Card className="flex flex-wrap justify-between gap-2 text-sm">
                <span>
                  <strong>{activity.player}</strong> jogou {activity.game}
                </span>
                <span>
                  Aposta {formatCurrency(activity.bet)} · Prêmio {formatCurrency(activity.win)} ·{" "}
                  <time dateTime={activity.at}>{new Date(activity.at).toLocaleTimeString("pt-BR")}</time>
                </span>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
