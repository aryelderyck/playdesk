import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { describeError } from "../../lib/api";
import { useSendBonus } from "./queries";
import { MAX_BONUS, MIN_BONUS, type Player } from "./types";

export function BonusForm({ player }: { player: Player }) {
  const bonus = useSendBonus(player.id);

  return (
    <form
      className="flex flex-wrap items-center gap-2"
      action={(formData) => bonus.mutate(Number(formData.get("amount")))}
    >
      {/* required, min, max e step: o navegador bloqueia o envio de valores inválidos. */}
      <Input
        type="number"
        name="amount"
        aria-label={`Valor do bônus para ${player.name}`}
        min={MIN_BONUS}
        max={MAX_BONUS}
        step={1}
        required
        className="w-24"
      />
      <Button type="submit" disabled={bonus.isPending}>
        {bonus.isPending ? "Enviando…" : "Dar bônus"}
      </Button>
      {bonus.isSuccess && (
        <span role="status" className="text-sm">
          Bônus enviado.
        </span>
      )}
      {bonus.isError && (
        <span role="alert" className="text-sm text-destructive">
          {describeError(bonus.error)}
        </span>
      )}
    </form>
  );
}
