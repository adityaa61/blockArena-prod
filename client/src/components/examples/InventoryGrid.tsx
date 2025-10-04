import { useState } from "react";
import InventoryGrid from "../InventoryGrid";
import type { NFTCardData } from "../NFTCard";

const mockCards: NFTCardData[] = [
  { id: "1", name: "Cyber Warrior", attack: 85, defense: 70, rarity: "legendary", level: 8, xp: 750, element: "electric", specialAbility: "Lightning Strike", critChance: 25 },
  { id: "2", name: "Neon Guardian", attack: 65, defense: 90, rarity: "rare", level: 6, xp: 520, element: "water", specialAbility: "Tidal Shield", critChance: 18 },
  { id: "3", name: "Digital Scout", attack: 45, defense: 40, rarity: "common", level: 2, xp: 120, element: "earth", specialAbility: "Quick Scan", critChance: 10 },
  { id: "4", name: "Plasma Knight", attack: 75, defense: 75, rarity: "legendary", level: 7, xp: 650, element: "fire", specialAbility: "Inferno Blade", critChance: 22 },
  { id: "5", name: "Shadow Striker", attack: 70, defense: 50, rarity: "rare", level: 5, xp: 400, element: "dark", specialAbility: "Shadow Curse", critChance: 20 },
  { id: "6", name: "Volt Runner", attack: 50, defense: 45, rarity: "common", level: 3, xp: 180, element: "electric", specialAbility: "Speed Boost", critChance: 12 },
];

export default function InventoryGridExample() {
  const [selectedCard, setSelectedCard] = useState<NFTCardData | null>(null);

  return (
    <div className="p-6">
      <InventoryGrid
        cards={mockCards}
        onCardSelect={(card) => {
          setSelectedCard(card);
          console.log("Selected card:", card.name);
        }}
        selectedCardId={selectedCard?.id}
      />
    </div>
  );
}
