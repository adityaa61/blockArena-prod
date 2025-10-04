import { createContext, useContext, useState, ReactNode } from "react";
import { type NFTCardData } from "@/components/NFTCard";

interface GameContextType {
  cards: NFTCardData[];
  addCard: (card: NFTCardData) => void;
  playerCard: NFTCardData | null;
  opponentCard: NFTCardData | null;
  setPlayerCard: (card: NFTCardData | null) => void;
  setOpponentCard: (card: NFTCardData | null) => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

const initialCards: NFTCardData[] = [
  {
    id: "starter-1",
    name: "Cyber Warrior",
    attack: 85,
    defense: 70,
    rarity: "legendary",
    level: 8,
    xp: 750,
    element: "electric",
    specialAbility: "Lightning Strike - Deals bonus electric damage",
    critChance: 25,
  },
  {
    id: "starter-2",
    name: "Neon Guardian",
    attack: 65,
    defense: 90,
    rarity: "rare",
    level: 6,
    xp: 520,
    element: "water",
    specialAbility: "Tidal Shield - Massive defense boost",
    critChance: 18,
  },
  {
    id: "starter-3",
    name: "Digital Scout",
    attack: 45,
    defense: 40,
    rarity: "common",
    level: 2,
    xp: 120,
    element: "earth",
    specialAbility: "Quick Scan - Minor damage",
    critChance: 10,
  },
];

const opponentCards: NFTCardData[] = [
  {
    id: "opponent-1",
    name: "Dark Striker",
    attack: 70,
    defense: 55,
    rarity: "rare",
    level: 4,
    xp: 320,
    element: "dark",
    specialAbility: "Shadow Curse - Drains life force",
    critChance: 20,
  },
  {
    id: "opponent-2",
    name: "Flame Lord",
    attack: 88,
    defense: 68,
    rarity: "legendary",
    level: 9,
    xp: 820,
    element: "fire",
    specialAbility: "Inferno Blast - Burns everything",
    critChance: 28,
  },
  {
    id: "opponent-3",
    name: "Thunder Beast",
    attack: 92,
    defense: 55,
    rarity: "legendary",
    level: 10,
    xp: 950,
    element: "electric",
    specialAbility: "Thunder Storm - Area damage",
    critChance: 30,
  },
  {
    id: "opponent-4",
    name: "Earth Golem",
    attack: 58,
    defense: 95,
    rarity: "rare",
    level: 5,
    xp: 450,
    element: "earth",
    specialAbility: "Stone Fortress - Unbreakable defense",
    critChance: 15,
  },
  {
    id: "opponent-5",
    name: "Aqua Serpent",
    attack: 75,
    defense: 72,
    rarity: "rare",
    level: 7,
    xp: 600,
    element: "water",
    specialAbility: "Tidal Tsunami - Overwhelming force",
    critChance: 22,
  },
];

export function GameProvider({ children }: { children: ReactNode }) {
  const [cards, setCards] = useState<NFTCardData[]>(initialCards);
  const [playerCard, setPlayerCard] = useState<NFTCardData | null>(initialCards[0]);
  const [opponentCard, setOpponentCard] = useState<NFTCardData | null>(opponentCards[0]);

  const addCard = (card: NFTCardData) => {
    setCards((prev) => [...prev, card]);
  };

  return (
    <GameContext.Provider
      value={{
        cards,
        addCard,
        playerCard,
        opponentCard,
        setPlayerCard,
        setOpponentCard,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error("useGame must be used within a GameProvider");
  }
  return context;
}

export { opponentCards };
