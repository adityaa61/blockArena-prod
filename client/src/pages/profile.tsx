import PlayerStats from "@/components/PlayerStats";
import InventoryGrid from "@/components/InventoryGrid";
import { type NFTCardData } from "@/components/NFTCard";

const mockAddress = "0x742d35Cc6634C0532925a3b844Bc454e4438f44e";

const mockStats = {
  wins: 24,
  losses: 8,
  totalBattles: 32,
  cardsOwned: 8,
  rank: 147,
  totalXP: 3420,
};

const topCards: NFTCardData[] = [
  { id: "1", name: "Cyber Warrior", attack: 85, defense: 70, rarity: "legendary", level: 8, xp: 750, element: "electric", specialAbility: "Lightning Strike", critChance: 25 },
  { id: "4", name: "Plasma Knight", attack: 75, defense: 75, rarity: "legendary", level: 7, xp: 650, element: "fire", specialAbility: "Inferno Blade", critChance: 22 },
  { id: "8", name: "Binary Assassin", attack: 80, defense: 60, rarity: "legendary", level: 6, xp: 550, element: "dark", specialAbility: "Void Strike", critChance: 28 },
];

export default function Profile() {
  return (
    <div className="min-h-screen py-24 px-4">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h1 className="font-display text-5xl font-bold text-foreground">
            Player Profile
          </h1>
          <p className="text-xl text-muted-foreground">
            Track your stats and view your best cards
          </p>
        </div>

        <PlayerStats address={mockAddress} stats={mockStats} />

        <div className="space-y-6">
          <h2 className="font-display text-3xl font-bold text-foreground">
            Top Cards
          </h2>
          <InventoryGrid cards={topCards} />
        </div>
      </div>
    </div>
  );
}
