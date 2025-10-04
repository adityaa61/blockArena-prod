import { useState } from "react";
import { useLocation } from "wouter";
import { useGame } from "@/contexts/GameContext";
import InventoryGrid from "@/components/InventoryGrid";
import { Button } from "@/components/ui/button";
import { type NFTCardData } from "@/components/NFTCard";
import { Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Inventory() {
  const [, setLocation] = useLocation();
  const { cards, setPlayerCard } = useGame();
  const { toast } = useToast();
  const [selectedCard, setSelectedCard] = useState<NFTCardData | null>(null);

  const handleCardSelect = (card: NFTCardData) => {
    setSelectedCard(card);
  };

  const handleBattle = () => {
    if (selectedCard) {
      setPlayerCard(selectedCard);
      toast({
        title: "Battle Character Selected!",
        description: `${selectedCard.name} is ready for battle.`,
      });
      setLocation("/battle");
    }
  };

  return (
    <div className="min-h-screen py-24 px-4">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-5xl font-bold text-foreground mb-2">
              Your Collection
            </h1>
            <p className="text-xl text-muted-foreground">
              {cards.length} cards owned
            </p>
          </div>
          <Button size="lg" onClick={() => setLocation("/mint")} data-testid="button-mint-new">
            <Plus className="mr-2" />
            Mint New Card
          </Button>
        </div>

        <InventoryGrid
          cards={cards}
          onCardSelect={handleCardSelect}
          selectedCardId={selectedCard?.id}
        />

        {selectedCard && (
          <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
            <Button size="lg" onClick={handleBattle} className="shadow-neon-cyan" data-testid="button-battle-selected">
              Battle with {selectedCard.name}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
