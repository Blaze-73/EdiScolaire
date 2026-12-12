"use client";

import { useActionState, useEffect } from "react";
import { useFormStatus } from "react-dom";
import { useRouter } from "next/navigation";
import { Check, Loader2, LockOpen, Lock } from "lucide-react";
import { cn } from "@/lib/utils";

export type SubscriptionState = { ok: boolean; message: string } | null;
export type SubscriptionAction = (
  state: SubscriptionState,
  formData: FormData,
) => Promise<SubscriptionState>;

function Submit({
  label,
  pendingLabel,
  tone,
  icon,
}: {
  label: string;
  pendingLabel: string;
  tone: "open" | "close";
  icon: "open" | "close";
}) {
  const { pending } = useFormStatus();
  const Icon = icon === "open" ? LockOpen : Lock;

  return (
    <button
      type="submit"
      disabled={pending}
      className={cn(
        "inline-flex w-full items-center justify-center gap-1.5 rounded-full px-4 py-2 text-[0.8rem] font-medium transition-colors duration-200 disabled:opacity-60",
        tone === "open"
          ? "bg-sage text-paper hover:bg-sage-2"
          : "border border-clay/35 bg-clay-3/50 text-clay hover:bg-clay-3",
      )}
    >
      {pending ? (
        <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
      ) : (
        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
      )}
      {pending ? pendingLabel : label}
    </button>
  );
}

/**
 * Deux boutons qui disent ce qu'ils font, et qui affichent le résultat.
 * Sans ce retour, un refus de la base restait invisible dans la console.
 */
export function SubscriptionControls({
  userId,
  status,
  action,
}: {
  userId: string;
  status: string | null;
  action: SubscriptionAction;
}) {
  const [state, formAction] = useActionState(action, null);
  const router = useRouter();

  useEffect(() => {
    if (state?.ok) router.refresh();
  }, [state, router]);

  return (
    <div className="w-full sm:w-auto">
      <div className="flex gap-2 max-sm:w-full">
        <form action={formAction} className="max-sm:flex-1">
          <input type="hidden" name="user_id" value={userId} />
          <input type="hidden" name="status" value="actif" />
          <input type="hidden" name="days" value="30" />
          <Submit label="Activer 30 jours" pendingLabel="Activation…" tone="open" icon="open" />
        </form>

        {status === "actif" ? (
          <form action={formAction} className="max-sm:flex-1">
            <input type="hidden" name="user_id" value={userId} />
            <input type="hidden" name="status" value="inactif" />
            <Submit label="Désactiver" pendingLabel="Fermeture…" tone="close" icon="close" />
          </form>
        ) : null}
      </div>

      {state ? (
        <p
          role="status"
          className={cn(
            "mt-2 flex items-center gap-1.5 text-[0.75rem] leading-snug",
            state.ok ? "text-sage" : "text-clay",
          )}
        >
          {state.ok ? (
            <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          ) : null}
          {state.message}
        </p>
      ) : null}
    </div>
  );
}
