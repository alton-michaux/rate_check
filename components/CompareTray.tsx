"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCompareTray } from "@/store/compareTray";
import { Button } from "@/components/ui/button";
import { X, ChevronUp, ChevronDown, BarChart2 } from "lucide-react";

export function CompareTray() {
  const { cards, removeCard, clearTray } = useCompareTray();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);

  if (cards.length === 0) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t bg-background shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between py-2">
          <span className="text-sm font-medium">
            Compare ({cards.length}/4)
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCollapsed((c) => !c)}
              className="p-1 text-muted-foreground hover:text-foreground"
              aria-label={collapsed ? "Expand tray" : "Collapse tray"}
            >
              {collapsed ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {!collapsed && (
          <div className="pb-3 flex flex-wrap items-center gap-2">
            {cards.map((card) => (
              <div
                key={card.id}
                className="flex items-center gap-1.5 rounded-full border bg-muted px-3 py-1 text-sm"
              >
                <span>{card.issuer} {card.name}</span>
                <button
                  onClick={() => removeCard(card.id)}
                  className="text-muted-foreground hover:text-foreground"
                  aria-label={`Remove ${card.name}`}
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            ))}

            <div className="ml-auto flex gap-2">
              <Button variant="ghost" size="sm" onClick={clearTray}>
                Clear all
              </Button>
              <Button
                size="sm"
                disabled={cards.length < 2}
                onClick={() => router.push("/compare")}
              >
                <BarChart2 className="h-4 w-4 mr-1.5" />
                Compare now
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
