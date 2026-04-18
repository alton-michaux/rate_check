"use client";

import Link from "next/link";
import { useCompareTray } from "@/store/compareTray";
import { ComparisonTable } from "@/components/ComparisonTable";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function ComparePage() {
  const { cards } = useCompareTray();

  return (
    <main className="max-w-7xl mx-auto px-4 py-8 pb-24 w-full">
      <div className="flex items-center gap-4 mb-6">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/">
            <ArrowLeft className="h-4 w-4 mr-1.5" />
            Back to cards
          </Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Compare Cards</h1>
          {cards.length > 0 && (
            <p className="text-sm text-muted-foreground">
              Comparing {cards.length} card{cards.length !== 1 ? "s" : ""}
            </p>
          )}
        </div>
      </div>

      <ComparisonTable />
    </main>
  );
}
