import { Link } from "@tanstack/react-router";
import { Badge } from "../../components/ui/badge";
import { Card } from "../../components/ui/card";
import { TYPE_LABELS, type Game } from "./types";

export function GameCard({ game }: { game: Game }) {
  return (
    <Card className="flex flex-col items-start gap-2">
      <h2 className="font-semibold">
        <Link to="/games/$gameId" params={{ gameId: String(game.id) }} className="hover:underline">
          {game.name}
        </Link>
      </h2>
      <p className="text-sm text-muted-foreground">{game.provider}</p>
      <Badge>{TYPE_LABELS[game.type]}</Badge>
    </Card>
  );
}
