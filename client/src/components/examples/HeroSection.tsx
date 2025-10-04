import { useState } from "react";
import HeroSection from "../HeroSection";

export default function HeroSectionExample() {
  const [isConnected, setIsConnected] = useState(false);

  return (
    <HeroSection
      onConnectWallet={() => {
        setIsConnected(true);
        console.log("Wallet connected");
      }}
      isConnected={isConnected}
    />
  );
}
