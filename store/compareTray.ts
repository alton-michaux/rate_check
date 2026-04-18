import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CreditCard } from "@/types/card";

const MAX_CARDS = 4;

interface CompareTrayState {
  cards: CreditCard[];
  addCard: (card: CreditCard) => void;
  removeCard: (id: string) => void;
  clearTray: () => void;
  isInTray: (id: string) => boolean;
  isFull: () => boolean;
}

export const useCompareTray = create<CompareTrayState>()(
  persist(
    (set, get) => ({
      cards: [],
      addCard: (card) => {
        if (get().cards.length < MAX_CARDS && !get().isInTray(card.id)) {
          set((state) => ({ cards: [...state.cards, card] }));
        }
      },
      removeCard: (id) =>
        set((state) => ({ cards: state.cards.filter((c) => c.id !== id) })),
      clearTray: () => set({ cards: [] }),
      isInTray: (id) => get().cards.some((c) => c.id === id),
      isFull: () => get().cards.length >= MAX_CARDS,
    }),
    { name: "compare-tray" }
  )
);
