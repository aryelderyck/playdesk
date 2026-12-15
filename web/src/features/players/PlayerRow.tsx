import { Badge } from "../../components/ui/badge";
import { Card } from "../../components/ui/card";
import { formatCurrency } from "../../lib/format";
import { BonusForm } from "./BonusForm";
import { RISK_LABELS, type Player } from "./types";

export function PlayerRow({ player }: { player: Player }) {
  return (
    <Card className="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h2 className="font-semibold">
          {player.name}{" "}
          <Badge className={player.risk === "high" ? "text-destructive" : ""}>
            Risco: {RISK_LABELS[player.risk]}
          </Badge>
        </h2>
        <p className="text-sm text-muted-foreground">
          Dias sem acessar: {player.daysInactive} · Bônus recebido: {formatCurrency(player.bonusTotal)}
        </p>
      </div>
      <BonusForm player={player} />
    </Card>
  );
}
