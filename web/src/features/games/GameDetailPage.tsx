import { getRouteApi, Link, useCanGoBack, useRouter } from "@tanstack/react-router";
import { QueryState } from "../../components/QueryState";
import { Card } from "../../components/ui/card";
import { useGame } from "./queries";
import { TYPE_LABELS, VOLATILITY_LABELS } from "./types";

const route = getRouteApi("/games/$gameId");
const BACK_LABEL = "← Voltar para Jogos";
const BACK_CLASS = "text-primary hover:underline";

// Voltar pelo histórico preserva os filtros. Quem abriu o link direto não tem histórico.
function BackToGames() {
  const router = useRouter();
  const canGoBack = useCanGoBack();

  if (canGoBack) {
    return (
      <button type="button" className={BACK_CLASS} onClick={() => router.history.back()}>
        {BACK_LABEL}
      </button>
    );
  }
  return (
    <Link to="/" className={BACK_CLASS}>
      {BACK_LABEL}
    </Link>
  );
}

export function GameDetailPage() {
  const { gameId } = route.useParams();
  const game = useGame(gameId);

  return (
    <section className="flex flex-col items-start gap-4">
      <BackToGames />
      <QueryState query={game}>
        {(data) => (
          <Card className="w-full max-w-md">
            <h1 className="mb-3 text-2xl font-bold">{data.name}</h1>
            <dl className="grid grid-cols-2 gap-2">
              <dt className="text-muted-foreground">Tipo</dt>
              <dd>{TYPE_LABELS[data.type]}</dd>
              <dt className="text-muted-foreground">Provedor</dt>
              <dd>{data.provider}</dd>
              <dt className="text-muted-foreground">RTP (retorno ao jogador)</dt>
              <dd>{data.rtp.toLocaleString("pt-BR")}%</dd>
              <dt className="text-muted-foreground">Volatilidade</dt>
              <dd>{VOLATILITY_LABELS[data.volatility]}</dd>
            </dl>
          </Card>
        )}
      </QueryState>
    </section>
  );
}
