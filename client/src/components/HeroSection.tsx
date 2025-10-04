import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Zap, Users, Trophy, Sparkles } from "lucide-react";
import { useState } from "react";
import { WalletState } from "./WalletConnect";
import { toast } from '@/hooks/use-toast';

interface HeroSectionProps {
  onConnectWallet?: () => void;
  isConnected?: boolean;
}

export default function HeroSection({ onConnectWallet, isConnected }: HeroSectionProps) {
    const [wallet, setWallet] = useState<WalletState>({
    address: null,
    isConnected: false,
    isConnecting: false,
  });

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background:
            "radial-gradient(circle at 20% 50%, rgba(0, 255, 255, 0.15) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(168, 85, 247, 0.15) 0%, transparent 50%)",
        }}
      />
      
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(0,255,255,0.03) 0px, transparent 2px, transparent 4px, rgba(0,255,255,0.03) 4px)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 py-24 text-center space-y-12">
        <div className="space-y-6 animate-slide-up">
          <div className="flex justify-center">
            <Badge variant="secondary" className="gap-2 text-sm py-2 px-4 backdrop-blur-sm" data-testid="badge-status">
              <div className="w-2 h-2 rounded-full bg-chart-3 animate-glow-pulse" />
              <span>Live on Polygon Mumbai</span>
            </Badge>
          </div>

          <h1 className="font-display text-6xl md:text-8xl font-black text-foreground tracking-tight">
            <span className="bg-gradient-to-r from-primary via-chart-2 to-primary bg-clip-text text-transparent animate-glow-pulse">
              BLOCK ARENA
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Enter the ultimate blockchain battleground. Mint powerful NFT cards, challenge opponents in turn-based combat, and prove your dominance on-chain.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          {!isConnected ? (
            <Button
              size="lg"
              onClick={onConnectWallet}
              className="text-lg px-8 py-6 shadow-neon-cyan"
              data-testid="button-connect-wallet"
            >
              <Zap className="mr-2 h-5 w-5" />
              Connect Wallet & Start
            </Button>
          ) : (
            <>
              <Button
                size="lg"
                variant="default"
                className="text-lg px-8 py-6"
                data-testid="button-mint-card"
              >
                <Sparkles className="mr-2 h-5 w-5" />
                Mint Your Card
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-6 backdrop-blur-sm"
                data-testid="button-enter-arena"
              >
                <Trophy className="mr-2 h-5 w-5" />
                Enter Arena
              </Button>
            </>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12">
          <FeatureCard
            icon={<Zap className="w-8 h-8 text-primary" />}
            title="Mint NFT Cards"
            description="Create unique battle cards with randomized stats stored on-chain"
          />
          <FeatureCard
            icon={<Users className="w-8 h-8 text-chart-2" />}
            title="PvP Battles"
            description="Challenge players in strategic turn-based combat"
          />
          <FeatureCard
            icon={<Trophy className="w-8 h-8 text-chart-4" />}
            title="Earn & Level Up"
            description="Win battles to gain XP and unlock legendary cards"
          />
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="p-6 rounded-lg bg-card/30 backdrop-blur-sm border border-border hover-elevate active-elevate-2 transition-all">
      <div className="flex justify-center mb-4">{icon}</div>
      <h3 className="font-display text-xl font-bold mb-2 text-foreground">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
}
