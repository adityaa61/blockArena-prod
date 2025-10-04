import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import ParticleEffect from "./ParticleEffect";
import { Sparkles, Check, ExternalLink } from "lucide-react";
import NFTCard, { type NFTCardData, type Rarity } from "./NFTCard";

interface MintCardProps {
  onMintComplete?: (card: NFTCardData) => void;
}

export default function MintCard({ onMintComplete }: MintCardProps) {
  const [isMinting, setIsMinting] = useState(false);
  const [mintedCard, setMintedCard] = useState<NFTCardData | null>(null);
  const [transactionHash, setTransactionHash] = useState<string | null>(null);

  const generateRandomCard = (): NFTCardData => {
    const rarityRoll = Math.random();
    let rarity: Rarity;
    if (rarityRoll < 0.1) rarity = "legendary";
    else if (rarityRoll < 0.3) rarity = "rare";
    else rarity = "common";

    const rarityMultiplier = {
      common: 1,
      rare: 1.3,
      legendary: 1.6,
    };

    const names = [
      "Cyber Warrior",
      "Neon Guardian",
      "Digital Scout",
      "Plasma Knight",
      "Shadow Striker",
      "Volt Runner",
      "Crystal Defender",
      "Binary Assassin",
    ];

    const elements: Array<"fire" | "water" | "electric" | "earth" | "dark"> = ["fire", "water", "electric", "earth", "dark"];
    const element = elements[Math.floor(Math.random() * elements.length)];

    const abilities = {
      fire: ["Inferno Blast", "Flame Strike", "Burning Rage"],
      water: ["Tidal Wave", "Hydro Shield", "Aqua Burst"],
      electric: ["Lightning Strike", "Thunder Shock", "Voltage Surge"],
      earth: ["Earthquake", "Stone Wall", "Terra Crush"],
      dark: ["Shadow Curse", "Void Strike", "Dark Ritual"],
    };

    const specialAbility = abilities[element][Math.floor(Math.random() * abilities[element].length)];

    return {
      id: Math.random().toString(36).substring(2, 15),
      name: names[Math.floor(Math.random() * names.length)],
      attack: Math.floor((30 + Math.random() * 50) * rarityMultiplier[rarity]),
      defense: Math.floor((30 + Math.random() * 50) * rarityMultiplier[rarity]),
      rarity,
      level: 1,
      xp: 0,
      element,
      specialAbility,
      critChance: Math.floor(8 + Math.random() * 15) + (rarity === "legendary" ? 10 : rarity === "rare" ? 5 : 0),
    };
  };

  const handleMint = async () => {
    setIsMinting(true);
    setMintedCard(null);
    setTransactionHash(null);

    await new Promise((resolve) => setTimeout(resolve, 2000));

    const card = generateRandomCard();
    const txHash = "0x" + Math.random().toString(16).slice(2, 66);

    setMintedCard(card);
    setTransactionHash(txHash);
    setIsMinting(false);
    onMintComplete?.(card);
    console.log("Minted card:", card);
    console.log("Transaction:", txHash);
  };

  const handleMintAnother = () => {
    setMintedCard(null);
    setTransactionHash(null);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {!mintedCard ? (
        <Card className="p-8 text-center space-y-6 bg-card/50 backdrop-blur-sm">
          <div className="flex justify-center">
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary/30 to-chart-2/30 flex items-center justify-center animate-glow-pulse">
              <Sparkles className="w-16 h-16 text-primary" />
            </div>
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-3xl font-bold text-foreground">Mint NFT Card</h2>
            <p className="text-muted-foreground">
              Create a unique battle card with randomized stats
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 py-4">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Common</p>
              <Badge variant="secondary" className="w-full">60%</Badge>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Rare</p>
              <Badge variant="secondary" className="w-full">30%</Badge>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Legendary</p>
              <Badge variant="default" className="w-full">10%</Badge>
            </div>
          </div>

          <Button
            size="lg"
            onClick={handleMint}
            disabled={isMinting}
            className="w-full text-lg py-6"
            data-testid="button-mint"
          >
            {isMinting ? (
              <>
                <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
                Minting...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-5 w-5" />
                Mint Card
              </>
            )}
          </Button>

          <p className="text-xs text-muted-foreground">
            Gas fees apply. Transaction will be recorded on Polygon Mumbai
          </p>
        </Card>
      ) : (
        <div className="space-y-6 animate-slide-up relative">
          <div className="absolute inset-0 z-0 pointer-events-none">
            <ParticleEffect type="mint" color={mintedCard.rarity === "legendary" ? "gold" : "purple"} />
          </div>
          <Card className="p-8 bg-card/50 backdrop-blur-sm space-y-6 relative z-10">
            <div className="flex items-center justify-center gap-2 text-chart-3">
              <Check className="w-6 h-6" />
              <h3 className="font-display text-2xl font-bold text-foreground">Mint Successful!</h3>
            </div>

            <div className="max-w-xs mx-auto">
              <NFTCard card={mintedCard} />
            </div>

            {transactionHash && (
              <Card className="p-4 bg-black/20">
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">Transaction Hash</p>
                  <div className="flex items-center gap-2">
                    <code className="flex-1 font-mono text-xs text-foreground break-all" data-testid="text-tx-hash">
                      {transactionHash}
                    </code>
                    <Button size="sm" variant="ghost" data-testid="button-view-tx">
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            )}

            <div className="flex gap-4">
              <Button variant="outline" className="flex-1" onClick={handleMintAnother} data-testid="button-mint-another">
                Mint Another
              </Button>
              <Button variant="default" className="flex-1" data-testid="button-view-inventory">
                View Inventory
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
