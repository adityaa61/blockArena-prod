import { useState } from "react";
import Header from "../Header";

export default function HeaderExample() {
  const [isConnected, setIsConnected] = useState(false);
  const [address] = useState("0x742d35Cc6634C0532925a3b844Bc454e4438f44e");

  return (
    <div>
      <Header
        isConnected={isConnected}
        address={isConnected ? address : undefined}
        onConnectWallet={() => {
          setIsConnected(true);
          console.log("Wallet connected");
        }}
      />
      <div className="p-6">
        <p className="text-muted-foreground">Content below header...</p>
      </div>
    </div>
  );
}
