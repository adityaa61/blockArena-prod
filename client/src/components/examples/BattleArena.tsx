import BattleArena from "../BattleArena";

export default function BattleArenaExample() {
  return (
    <div className="p-6">
      <BattleArena
        playerCard={{
          id: "player-1",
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
        opponentCard={{
          id: "opponent-1",
          name: "Dark Striker",
          attack: 70,
          defense: 55,
          rarity: "rare",
          level: 4,
          xp: 320,
          element: "dark",
          specialAbility: "Shadow Curse - Drains life force",
          critChance: 20,
        }}
        onBattleEnd={(winner) => console.log("Battle ended, winner:", winner)}
      />
    </div>
  );
}
