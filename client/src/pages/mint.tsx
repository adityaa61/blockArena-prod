import { useLocation } from "wouter";
import { useGame } from "@/contexts/GameContext";
import MintCard from "@/components/MintCard";
import { type NFTCardData } from "@/components/NFTCard";
import { useToast } from "@/hooks/use-toast";

export default function Mint() {
  const [, setLocation] = useLocation();
  const { addCard } = useGame();
  const { toast } = useToast();

  const handleMintComplete = (card: NFTCardData) => {
    addCard(card);
    toast({
      title: "Card Added to Inventory!",
      description: `${card.name} has been added to your collection.`,
    });
  };

  return (
    <div className="min-h-screen py-24 px-4">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h1 className="font-display text-5xl font-bold text-foreground">
            Mint NFT Card
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Create your unique battle card with randomized stats stored permanently on the blockchain
          </p>
        </div>

        <MintCard onMintComplete={handleMintComplete} />
      </div>
    </div>
  );
}
