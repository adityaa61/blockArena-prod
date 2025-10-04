import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Zap, Shield, TrendingUp } from "lucide-react";

export type Rarity = "common" | "rare" | "legendary";
export type ElementType = "fire" | "water" | "electric" | "earth" | "dark";

export interface NFTCardData {
  id: string;
  name: string;
  attack: number;
  defense: number;
  rarity: Rarity;
  level: number;
  xp: number;
  element: ElementType;
  specialAbility: string;
  critChance: number;
  imageUrl?: string;
}

interface NFTCardProps {
  card: NFTCardData;
  onClick?: () => void;
  isSelected?: boolean;
  showStats?: boolean;
}

const rarityColors = {
  common: "from-gray-600 to-gray-800 border-gray-500",
  rare: "from-purple-600 to-purple-900 border-purple-500",
  legendary: "from-amber-500 to-orange-700 border-amber-400",
};

const rarityGlow = {
  common: "",
  rare: "shadow-neon-purple",
  legendary: "shadow-neon-cyan",
};

const elementColors = {
  fire: "from-red-600 to-orange-600",
  water: "from-blue-600 to-cyan-600",
  electric: "from-yellow-400 to-purple-600",
  earth: "from-green-700 to-emerald-600",
  dark: "from-purple-900 to-black",
};

const elementIcons = {
  fire: "🔥",
  water: "💧",
  electric: "⚡",
  earth: "🌍",
  dark: "🌑",
};

export default function NFTCard({ card, onClick, isSelected, showStats = false }: NFTCardProps) {
  const [isFlipped, setIsFlipped] = useState(showStats);

  const handleClick = () => {
    if (!showStats) {
      setIsFlipped(!isFlipped);
    }
    onClick?.();
  };

  return (
    <div
      className="relative w-full aspect-[2/3] cursor-pointer group"
      style={{ perspective: "1000px" }}
      onClick={handleClick}
      data-testid={`card-${card.id}`}
    >
      <div
        className={`relative w-full h-full transition-transform duration-600 ${
          isFlipped ? "[transform:rotateY(180deg)]" : ""
        }`}
        style={{ transformStyle: "preserve-3d" }}
      >
        <Card
          className={`absolute inset-0 overflow-hidden bg-gradient-to-br ${
            rarityColors[card.rarity]
          } ${rarityGlow[card.rarity]} border-2 ${
            isSelected ? "ring-4 ring-primary" : ""
          } hover-elevate active-elevate-2`}
          style={{ backfaceVisibility: "hidden" }}
        >
          <div className="relative h-full flex flex-col">
            <div className="absolute top-2 left-2 right-2 flex justify-between items-start z-10">
              <div className="flex gap-1">
                <Badge variant="secondary" className="font-mono text-xs" data-testid={`badge-level-${card.id}`}>
                  LVL {card.level}
                </Badge>
                <Badge variant="secondary" className="text-xs" data-testid={`badge-element-${card.id}`}>
                  {elementIcons[card.element]}
                </Badge>
              </div>
              <Badge
                variant={card.rarity === "legendary" ? "default" : "secondary"}
                className="capitalize text-xs"
                data-testid={`badge-rarity-${card.id}`}
              >
                {card.rarity}
              </Badge>
            </div>

            <div className="flex-1 flex items-center justify-center p-6 relative">
              <div className={`w-32 h-32 rounded-full bg-gradient-to-br ${elementColors[card.element]}/30 backdrop-blur-sm flex items-center justify-center animate-glow-pulse border-2 border-current`}>
                <div className="text-5xl">{elementIcons[card.element]}</div>
              </div>
              <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm px-2 py-1 rounded text-xs font-mono text-chart-4">
                CRIT {card.critChance}%
              </div>
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "repeating-linear-gradient(0deg, rgba(0,255,255,0.03) 0px, transparent 2px, transparent 4px, rgba(0,255,255,0.03) 4px)",
                }}
              />
            </div>

            <div className="p-4 bg-black/40 backdrop-blur-sm border-t border-primary/30">
              <h3 className="font-display font-bold text-lg mb-1 text-foreground" data-testid={`text-name-${card.id}`}>
                {card.name}
              </h3>
              <p className="text-xs text-muted-foreground mb-2 truncate" title={card.specialAbility}>
                {card.specialAbility}
              </p>
              <div className="flex gap-4 text-sm">
                <div className="flex items-center gap-1">
                  <Zap className="w-4 h-4 text-destructive" />
                  <span className="font-mono font-bold text-foreground" data-testid={`text-attack-${card.id}`}>{card.attack}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Shield className="w-4 h-4 text-chart-3" />
                  <span className="font-mono font-bold text-foreground" data-testid={`text-defense-${card.id}`}>{card.defense}</span>
                </div>
              </div>
            </div>
          </div>
        </Card>

        <Card
          className={`absolute inset-0 bg-gradient-to-br ${rarityColors[card.rarity]} ${rarityGlow[card.rarity]} border-2 p-6`}
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          <div className="h-full flex flex-col justify-between">
            <div>
              <h3 className="font-display font-bold text-xl mb-2 text-foreground">{card.name}</h3>
              <div className="mb-4 p-2 bg-black/40 rounded text-xs text-muted-foreground">
                <span className="font-semibold text-foreground">Special:</span> {card.specialAbility}
              </div>
              <div className="space-y-3">
                <StatBar label="Attack" value={card.attack} max={100} icon={<Zap className="w-4 h-4" />} color="destructive" />
                <StatBar label="Defense" value={card.defense} max={100} icon={<Shield className="w-4 h-4" />} color="chart-3" />
                <StatBar label="Crit %" value={card.critChance} max={50} icon={<span className="text-chart-4">✨</span>} color="chart-4" />
                <StatBar label="XP" value={card.xp} max={1000} icon={<TrendingUp className="w-4 h-4" />} color="primary" />
              </div>
            </div>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex justify-between">
                <span>Element:</span>
                <span className="font-bold text-foreground">{elementIcons[card.element]} {card.element}</span>
              </div>
              <div className="flex justify-between">
                <span>Level:</span>
                <span className="font-mono font-bold text-foreground">{card.level}</span>
              </div>
              <div className="flex justify-between">
                <span>Rarity:</span>
                <span className="capitalize font-bold text-foreground">{card.rarity}</span>
              </div>
              <div className="flex justify-between">
                <span>Token ID:</span>
                <span className="font-mono text-xs text-foreground">#{card.id.slice(0, 8)}</span>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

function StatBar({
  label,
  value,
  max,
  icon,
  color,
}: {
  label: string;
  value: number;
  max: number;
  icon: React.ReactNode;
  color: string;
}) {
  const percentage = (value / max) * 100;

  return (
    <div>
      <div className="flex items-center justify-between mb-1 text-sm">
        <div className="flex items-center gap-2 text-foreground">
          {icon}
          <span>{label}</span>
        </div>
        <span className="font-mono font-bold text-foreground">{value}</span>
      </div>
      <div className="h-2 bg-black/40 rounded-full overflow-hidden">
        <div
          className={`h-full bg-${color} transition-all duration-500 rounded-full`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
