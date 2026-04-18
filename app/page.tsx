"use client";

import { useState, useCallback } from "react";
import { useQuery } from "@tanstack/react-query";
import type { CreditCard } from "@/types/card";
import { CardSearchBar } from "@/components/CardSearchBar";
import { CardCatalog } from "@/components/CardCatalog";

async function fetchCards(query: string): Promise<CreditCard[]> {
  const params = query ? `?q=${encodeURIComponent(query)}` : "";
  const res = await fetch(`/api/cards${params}`);
  if (!res.ok) throw new Error("Failed to fetch cards");
  return res.json();
}

export default function HomePage() {
  const [query, setQuery] = useState("");

  const { data: cards = [], isLoading } = useQuery({
    queryKey: ["cards", query],
    queryFn: () => fetchCards(query),
    staleTime: 1000 * 60 * 5,
  });

  const handleSearch = useCallback((q: string) => {
    setQuery(q);
  }, []);

  return (
    <main className="max-w-7xl mx-auto px-4 py-8 pb-32 w-full">
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight mb-1">RateCheck</h1>
        <p className="text-muted-foreground">
          Compare credit cards side by side — pick up to 4.
        </p>
      </header>

      <div className="mb-6">
        <CardSearchBar onSearch={handleSearch} />
      </div>

      <CardCatalog cards={cards} isLoading={isLoading} />
    </main>
  );
}
