import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Target, TrendingUp, Users } from "lucide-react";

interface PlayerStatsProps {
  address: string;
  stats: {
    wins: number;
    losses: number;
    totalBattles: number;
    cardsOwned: number;
    rank: number;
    totalXP: number;
  };
}

export default function PlayerStats({ address, stats }: PlayerStatsProps) {
  const winRate = stats.totalBattles > 0 ? Math.round((stats.wins / stats.totalBattles) * 100) : 0;

  return (
    <div className="space-y-6">
      <Card className="p-6 bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="font-display text-2xl font-bold text-foreground mb-1">Player Profile</h2>
            <p className="font-mono text-sm text-muted-foreground" data-testid="text-address">
              {address.slice(0, 10)}...{address.slice(-8)}
            </p>
          </div>
          <Badge variant="default" className="text-lg px-4 py-2" data-testid="badge-rank">
            #{stats.rank}
          </Badge>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            icon={<Trophy className="w-6 h-6 text-chart-4" />}
            label="Wins"
            value={stats.wins}
            testId="stat-wins"
          />
          <StatCard
            icon={<Target className="w-6 h-6 text-destructive" />}
            label="Losses"
            value={stats.losses}
            testId="stat-losses"
          />
          <StatCard
            icon={<Users className="w-6 h-6 text-primary" />}
            label="Cards Owned"
            value={stats.cardsOwned}
            testId="stat-cards"
          />
          <StatCard
            icon={<TrendingUp className="w-6 h-6 text-chart-3" />}
            label="Total XP"
            value={stats.totalXP}
            testId="stat-xp"
          />
        </div>
      </Card>

      <Card className="p-6 bg-card/50 backdrop-blur-sm">
        <h3 className="font-display text-xl font-bold mb-4 text-foreground">Battle Statistics</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Total Battles</span>
            <span className="font-mono font-bold text-lg text-foreground" data-testid="text-total-battles">{stats.totalBattles}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Win Rate</span>
            <Badge
              variant={winRate >= 50 ? "default" : "secondary"}
              className="font-mono text-base"
              data-testid="badge-win-rate"
            >
              {winRate}%
            </Badge>
          </div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-muted-foreground">Performance</span>
            </div>
            <div className="h-3 bg-black/40 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-chart-3 to-primary transition-all duration-500"
                style={{ width: `${winRate}%` }}
              />
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  testId,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  testId: string;
}) {
  return (
    <div className="p-4 rounded-lg bg-black/20 border border-border hover-elevate transition-all">
      <div className="flex items-center gap-3 mb-2">
        {icon}
        <span className="text-sm text-muted-foreground">{label}</span>
      </div>
      <p className="font-mono text-2xl font-bold text-foreground" data-testid={testId}>{value}</p>
    </div>
  );
}
