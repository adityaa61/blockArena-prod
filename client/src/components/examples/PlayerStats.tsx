import PlayerStats from "../PlayerStats";

export default function PlayerStatsExample() {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <PlayerStats
        address="0x742d35Cc6634C0532925a3b844Bc454e4438f44e"
        stats={{
          wins: 24,
          losses: 8,
          totalBattles: 32,
          cardsOwned: 12,
          rank: 147,
          totalXP: 3420,
        }}
      />
    </div>
  );
}
