import { useState } from "react";
import HeroSection from "@/components/HeroSection";
import WalletConnect from "@/components/WalletConnect";
import { useLocation } from "wouter";

export default function Home() {
  const [, setLocation] = useLocation();
  const [isConnected, setIsConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState<string>("");

  const handleConnect = (address: string) => {
    setIsConnected(true);
    setWalletAddress(address);
    console.log("Wallet connected:", address);
  };

  const handleGetStarted = () => {
    if (!isConnected) {
      window.scrollTo({ top: window.innerHeight, behavior: "smooth" });
    } else {
      setLocation("/mint");
    }
  };

  return (
    <div className="min-h-screen">
      <HeroSection onConnectWallet={handleGetStarted} isConnected={isConnected} />
      
      {!isConnected && (
        <div className="max-w-4xl mx-auto px-4 py-24">
          <WalletConnect onConnect={handleConnect} />
        </div>
      )}

      {isConnected && (
        <div className="max-w-6xl mx-auto px-4 py-24 text-center">
          <h2 className="font-display text-4xl font-bold mb-6 text-foreground">
            Ready to Battle!
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Your wallet is connected. Start by minting your first card.
          </p>
        </div>
      )}
    </div>
  );
}
