import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Wallet, Check, AlertCircle } from "lucide-react";
import { toast } from '@/hooks/use-toast';


// Extend the Window interface to include ethereum
declare global {
  interface Window {
    ethereum?: any;
  }
}

interface WalletConnectProps {
  onConnect?: (address: string) => void;
  className?: string;
}
export interface WalletState {
  address: string | null;
  isConnected: boolean;
  isConnecting: boolean;
}



export default function WalletConnect({ onConnect, className }: WalletConnectProps) {
  const [isConnecting, setIsConnecting] = useState(false);
  const [address, setAddress] = useState<string | null>(null);
  const [network, setNetwork] = useState<string>("Polygon Mumbai");
 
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

  if (address) {
    return (
      <div className={className}>
        <Card className="p-4 flex items-center gap-4 bg-card/50 backdrop-blur-sm">
          <Badge variant="default" className="gap-2" data-testid="badge-network">
            <div className="w-2 h-2 rounded-full bg-chart-3 animate-glow-pulse" />
            {network}
          </Badge>
          <div className="flex-1 flex items-center gap-2">
            <Check className="w-4 h-4 text-chart-3" />
            <span className="font-mono text-sm text-foreground" data-testid="text-address">
              {address.slice(0, 6)}...{address.slice(-4)}
            </span>
          </div>
          <Button
            size="sm"
            variant="outline"
            onClick={handleDisconnect}
            data-testid="button-disconnect"
          >
            Disconnect
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className={className}>
      <Card className="p-8 text-center space-y-6 bg-card/50 backdrop-blur-sm">
        <div className="flex justify-center">
          <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center animate-glow-pulse">
            <Wallet className="w-10 h-10 text-primary" />
          </div>
        </div>
        
        <div className="space-y-2">
          <h3 className="font-display text-2xl font-bold text-foreground">Connect Your Wallet</h3>
          <p className="text-muted-foreground">
            Connect your MetaMask wallet to start minting cards and battling
          </p>
        </div>

        <div className="flex items-center gap-2 justify-center text-sm text-muted-foreground">
          <AlertCircle className="w-4 h-4" />
          <span>Make sure you're on {network}</span>
        </div>

        <Button
          size="lg"
          onClick={handleConnect}
          disabled={isConnecting}
          className="w-full"
          data-testid="button-connect"
        >
          {isConnecting ? (
            <>
              <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
              Connecting...
            </>
          ) : (
            <>
              <Wallet className="w-5 h-5 mr-2" />
              Connect MetaMask
            </>
          )}
        </Button>
      </Card>
    </div>
  );
}
