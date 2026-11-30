"use client";

import { useState } from "react";
import { Plans } from "@/components/plans";
import { cn } from "@/lib/utils";

export function PlansSwitch() {
  const [period, setPeriod] = useState<"monthly" | "yearly">("monthly");

  return (
    <div>
      <div
        role="group"
        aria-label="Périodicité de l’abonnement"
        className="mx-auto mb-10 flex w-fit items-center gap-1 rounded-full border border-line bg-paper p-1"
      >
        <button
          type="button"
          onClick={() => setPeriod("monthly")}
          aria-pressed={period === "monthly"}
          className={cn(
            "rounded-full px-4 py-2 text-[0.82rem] font-medium transition-colors duration-200",
            period === "monthly" ? "bg-ink text-paper" : "text-ink-2 hover:text-ink",
          )}
        >
          Mensuel
        </button>
        <button
          type="button"
          onClick={() => setPeriod("yearly")}
          aria-pressed={period === "yearly"}
          className={cn(
            "rounded-full px-4 py-2 text-[0.82rem] font-medium transition-colors duration-200",
            period === "yearly" ? "bg-ink text-paper" : "text-ink-2 hover:text-ink",
          )}
        >
          Annuel
          <span
            className={cn(
              "ms-2 rounded-full px-2 py-0.5 text-[0.6rem] uppercase tracking-[0.1em]",
              period === "yearly" ? "bg-saffron text-ink" : "bg-saffron-3 text-ink",
            )}
          >
            −17{"\u00A0"}%
          </span>
        </button>
      </div>

      <Plans period={period} />
    </div>
  );
}
