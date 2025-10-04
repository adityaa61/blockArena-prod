import NFTCard from "../NFTCard";

export default function NFTCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
      <NFTCard
        card={{
          id: "1",
          name: "Cyber Warrior",
          attack: 75,
          defense: 60,
          rarity: "legendary",
          level: 5,
          xp: 450,
          element: "electric",
          specialAbility: "Lightning Strike - Deals bonus electric damage",
          critChance: 25,
        }}
      />
      <NFTCard
        card={{
          id: "2",
          name: "Neon Guardian",
          attack: 55,
          defense: 80,
          rarity: "rare",
          level: 3,
          xp: 220,
          element: "water",
          specialAbility: "Tidal Shield - Massive defense boost",
          critChance: 15,
        }}
      />
      <NFTCard
        card={{
          id: "3",
          name: "Digital Scout",
          attack: 40,
          defense: 35,
          rarity: "common",
          level: 1,
          xp: 50,
          element: "earth",
          specialAbility: "Quick Scan - Minor damage to all enemies",
          critChance: 10,
        }}
      />
    </div>
  );
}
