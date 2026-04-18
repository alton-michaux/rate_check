"use client";

import { useCompareTray } from "@/store/compareTray";
import type { CreditCard } from "@/types/card";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

type Row = {
  label: string;
  getValue: (card: CreditCard) => string;
  lowerIsBetter?: boolean;
};

const sections: { title: string; rows: Row[] }[] = [
  {
    title: "APR",
    rows: [
      { label: "Purchase APR", getValue: (c) => c.apr.purchase },
      { label: "Balance Transfer APR", getValue: (c) => c.apr.balanceTransfer },
      { label: "Cash Advance APR", getValue: (c) => c.apr.cashAdvance },
      { label: "Penalty APR", getValue: (c) => c.apr.penalty ?? "N/A" },
    ],
  },
  {
    title: "Fees",
    rows: [
      { label: "Annual Fee", getValue: (c) => c.fees.annual, lowerIsBetter: true },
      { label: "Foreign Transaction Fee", getValue: (c) => c.fees.foreignTransaction, lowerIsBetter: true },
      { label: "Late Payment Fee", getValue: (c) => c.fees.latePayment, lowerIsBetter: true },
      { label: "Balance Transfer Fee", getValue: (c) => c.fees.balanceTransfer, lowerIsBetter: true },
    ],
  },
  {
    title: "Rewards",
    rows: [
      { label: "Base Earn Rate", getValue: (c) => c.rewards.baseEarnRate },
      { label: "Bonus Categories", getValue: (c) => c.rewards.bonusCategories.join(", ") || "None" },
      { label: "Welcome Offer", getValue: (c) => c.rewards.welcomeOffer ?? "None" },
      { label: "Rewards Expiry", getValue: (c) => c.rewards.rewardsExpiry ?? "N/A" },
    ],
  },
  {
    title: "Eligibility",
    rows: [
      { label: "Min Credit Score", getValue: (c) => c.eligibility.minCreditScore ?? "N/A" },
      { label: "Income Requirement", getValue: (c) => c.eligibility.incomeRequirement ?? "N/A" },
      { label: "Credit Limit Range", getValue: (c) => c.eligibility.creditLimitRange ?? "N/A" },
    ],
  },
];

function isBestValue(row: Row, value: string, allValues: string[]): boolean {
  if (!row.lowerIsBetter) return false;
  if (value === "None" || value === "$0") return true;
  const nones = allValues.filter((v) => v === "None" || v === "$0");
  if (nones.length > 0) return value === "None" || value === "$0";
  return false;
}

export function ComparisonTable() {
  const { cards, removeCard } = useCompareTray();

  if (cards.length === 0) {
    return (
      <p className="text-center text-muted-foreground py-16">
        No cards in your compare tray. Go back and add some.
      </p>
    );
  }

  return (
    <div className="overflow-x-auto pb-8">
      <table className="w-full min-w-[600px] text-sm border-collapse">
        <thead>
          <tr>
            <th className="text-left p-3 w-48 text-muted-foreground font-medium" />
            {cards.map((card) => (
              <th key={card.id} className="p-3 text-center min-w-[180px]">
                <div className="flex flex-col items-center gap-1">
                  <span className="text-xs text-muted-foreground">{card.issuer}</span>
                  <span className="font-semibold">{card.name}</span>
                  <button
                    onClick={() => removeCard(card.id)}
                    className="text-muted-foreground hover:text-destructive mt-1"
                    aria-label={`Remove ${card.name}`}
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {sections.map((section) => (
            <>
              <tr key={section.title}>
                <td
                  colSpan={cards.length + 1}
                  className="bg-muted/60 px-3 py-2 font-semibold text-xs uppercase tracking-wider text-muted-foreground"
                >
                  {section.title}
                </td>
              </tr>
              {section.rows.map((row) => {
                const values = cards.map((c) => row.getValue(c));
                return (
                  <tr key={row.label} className="border-b last:border-0 hover:bg-muted/30 transition-colors">
                    <td className="p-3 text-muted-foreground">{row.label}</td>
                    {cards.map((card, i) => {
                      const val = values[i];
                      const best = isBestValue(row, val, values);
                      return (
                        <td
                          key={card.id}
                          className={cn(
                            "p-3 text-center",
                            best && "text-green-600 dark:text-green-400 font-medium"
                          )}
                        >
                          {val}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </>
          ))}
        </tbody>
      </table>
    </div>
  );
}
