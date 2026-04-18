"use client";

import { useCompareTray } from "@/store/compareTray";
import type { CreditCard } from "@/types/card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus, Check } from "lucide-react";

interface Props {
  card: CreditCard;
}

export function CardTile({ card }: Props) {
  const { addCard, isInTray, isFull } = useCompareTray();
  const inTray = isInTray(card.id);
  const full = isFull();

  return (
    <Card className="flex flex-col justify-between h-full">
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-xs text-muted-foreground">{card.issuer}</p>
            <CardTitle className="text-base leading-tight">{card.name}</CardTitle>
          </div>
          <Badge variant="outline" className="shrink-0 text-xs">
            {card.network}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-1 text-sm">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Annual fee</span>
          <span className="font-medium">{card.fees.annual}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Purchase APR</span>
          <span className="font-medium">{card.apr.purchase}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Base rewards</span>
          <span className="font-medium truncate max-w-[55%] text-right">
            {card.rewards.baseEarnRate}
          </span>
        </div>

        <Button
          size="sm"
          className="w-full mt-3"
          variant={inTray ? "secondary" : "default"}
          disabled={inTray || (!inTray && full)}
          onClick={() => addCard(card)}
        >
          {inTray ? (
            <>
              <Check className="h-3 w-3 mr-1" /> Added
            </>
          ) : (
            <>
              <Plus className="h-3 w-3 mr-1" />
              {full ? "Tray full" : "Add to compare"}
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  );
}
