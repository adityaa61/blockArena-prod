import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Wallet, User, Swords } from "lucide-react";
import { Link, useLocation } from "wouter";
import { toast } from '@/hooks/use-toast';
import { useState } from "react";
import { WalletState } from "./WalletConnect";

interface HeaderProps {
  isConnected?: boolean;
  address?: string;
  onConnectWallet?: () => void;
}

export default function Header({ isConnected,  onConnectWallet }: HeaderProps) {
  const [location] = useLocation();
  const [address, setAddress] = useState<string | null>(null);
      const [wallet, setWallet] = useState<WalletState>({
      address: null,
      isConnected: false,
      isConnecting: false,
    });
  
 const handleConnect = async () => {
    if (typeof window.ethereum === 'undefined') {
      toast({
        title: "MetaMask not detected",
        description: "Please install MetaMask to connect your wallet.",
        variant: "destructive",
      });
      return;
    }

    setWallet(prev => ({ ...prev, isConnecting: true }));

    try {
      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts',
      });

      setWallet({
        address: accounts[0],
        isConnected: true,
        isConnecting: false,
      });

      toast({
        title: "Wallet Connected",
        description: `Connected to ${accounts[0].slice(0, 6)}...${accounts[0].slice(-4)}`,
      });
    } catch (error: any) {
      setWallet(prev => ({ ...prev, isConnecting: false }));
      toast({
        title: "Connection Failed",
        description: error.message || "Failed to connect wallet",
        variant: "destructive",
      });
    }
  };

  const handleDisconnect = () => {
    setAddress(null);
    console.log("Wallet disconnected");
  };
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
        <Link href="/" className="no-underline">
          <div className="flex items-center gap-2 cursor-pointer hover-elevate active-elevate-2 px-3 py-2 rounded-lg transition-all">
            <Swords className="w-6 h-6 text-primary" />
            <h1 className="font-display text-2xl font-black bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
              BLOCK ARENA
            </h1>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-2">
          <Link href="/">
            <Button
              variant={location === "/" ? "secondary" : "ghost"}
              data-testid="nav-home"
            >
              Home
            </Button>
          </Link>
          <Link href="/inventory">
            <Button
              variant={location === "/inventory" ? "secondary" : "ghost"}
              data-testid="nav-inventory"
            >
              Inventory
            </Button>
          </Link>
          <Link href="/battle">
            <Button
              variant={location === "/battle" ? "secondary" : "ghost"}
              data-testid="nav-battle"
            >
              Battle
            </Button>
          </Link>
          <Link href="/profile">
            <Button
              variant={location === "/profile" ? "secondary" : "ghost"}
              data-testid="nav-profile"
            >
              Profile
            </Button>
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="gap-2" data-testid="badge-network">
            <div className="w-2 h-2 rounded-full bg-chart-3 animate-glow-pulse" />
            <span className="hidden sm:inline">Mumbai</span>
          </Badge>

          {wallet.isConnected && wallet.address ? (
  <Button variant="outline" size="sm" data-testid="button-wallet-connected">
    <Wallet className="w-4 h-4 mr-2" />
    <span className="font-mono">
      {wallet.address.slice(0, 6)}...{wallet.address.slice(-4)}
    </span>
  </Button>
) : (
  <Button 
    onClick={handleConnect} 
    size="sm" 
    disabled={wallet.isConnecting}
    data-testid="button-connect-header"
  >
    <Wallet className="w-4 h-4 mr-2" />
    <span className="hidden sm:inline">
      {wallet.isConnecting ? "Connecting..." : "Connect"}
    </span>
  </Button>
)}
        </div>
      </div>
    </header>
  );
}
