import { useState } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { GameProvider } from "@/contexts/GameContext";
import Header from "@/components/Header";
import Home from "@/pages/home";
import Mint from "@/pages/mint";
import Inventory from "@/pages/inventory";
import Battle from "@/pages/battle";
import Profile from "@/pages/profile";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/mint" component={Mint} />
      <Route path="/inventory" component={Inventory} />
      <Route path="/battle" component={Battle} />
      <Route path="/profile" component={Profile} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const [isConnected, setIsConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState<string>("");

  const handleConnectWallet = () => {
    setTimeout(() => {
      const mockAddress = "0x" + Math.random().toString(16).slice(2, 42);
      setWalletAddress(mockAddress);
      setIsConnected(true);
      console.log("Wallet connected:", mockAddress);
    }, 1000);
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <GameProvider>
          <div className="min-h-screen bg-background">
            <Header
              isConnected={isConnected}
              address={walletAddress}
              onConnectWallet={handleConnectWallet}
            />
            <Router />
          </div>
          <Toaster />
        </GameProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
