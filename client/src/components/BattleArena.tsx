import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import NFTCard, { type NFTCardData, type ElementType } from "./NFTCard";
import ParticleEffect from "./ParticleEffect";
import { Swords, Shield, Zap, Sparkles } from "lucide-react";

interface BattleArenaProps {
  playerCard: NFTCardData;
  opponentCard: NFTCardData;
  onBattleEnd?: (winner: "player" | "opponent") => void;
}

type BattleAction = "attack" | "defend" | "special";

const elementAdvantages: Record<ElementType, ElementType[]> = {
  fire: ["earth", "dark"],
  water: ["fire", "earth"],
  electric: ["water", "dark"],
  earth: ["electric", "fire"],
  dark: ["water", "electric"],
};

export default function BattleArena({ playerCard, opponentCard, onBattleEnd }: BattleArenaProps) {
  const [playerHealth, setPlayerHealth] = useState(100);
  const [opponentHealth, setOpponentHealth] = useState(100);
  const [playerEnergy, setPlayerEnergy] = useState(50);
  const [opponentEnergy, setOpponentEnergy] = useState(50);
  const [turn, setTurn] = useState(1);
  const [maxTurns] = useState(5);
  const [isPlayerTurn, setIsPlayerTurn] = useState(true);
  const [battleLog, setBattleLog] = useState<string[]>([]);
  const [damageNumbers, setDamageNumbers] = useState<{ id: string; damage: number; isCrit: boolean; isPlayer: boolean }[]>([]);
  const [winner, setWinner] = useState<"player" | "opponent" | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [playerDefending, setPlayerDefending] = useState(false);
  const [opponentDefending, setOpponentDefending] = useState(false);

  const addLog = (message: string) => {
    setBattleLog((prev) => [...prev.slice(-8), message]);
  };

  const showDamage = (damage: number, isCrit: boolean, isPlayer: boolean) => {
    const id = Math.random().toString(36);
    setDamageNumbers((prev) => [...prev, { id, damage, isCrit, isPlayer }]);
    setTimeout(() => {
      setDamageNumbers((prev) => prev.filter((d) => d.id !== id));
    }, 1500);
  };

  const hasElementAdvantage = (attacker: ElementType, defender: ElementType): boolean => {
    return elementAdvantages[attacker]?.includes(defender) || false;
  };

  const calculateDamage = (
    attacker: NFTCardData,
    defender: NFTCardData,
    action: BattleAction,
    isDefending: boolean
  ) => {
    let baseAttack = attacker.attack;
    
    if (action === "special") {
      baseAttack = Math.floor(baseAttack * 1.8);
    }

    const isCrit = Math.random() * 100 < attacker.critChance;
    if (isCrit) {
      baseAttack = Math.floor(baseAttack * 1.5);
    }

    const hasAdvantage = hasElementAdvantage(attacker.element, defender.element);
    if (hasAdvantage) {
      baseAttack = Math.floor(baseAttack * 1.3);
    }

    const effectiveDefense = isDefending ? defender.defense * 1.8 : defender.defense;
    const random = Math.floor(Math.random() * 15) - 7;
    const damage = Math.max(5, Math.floor(baseAttack - effectiveDefense * 0.4 + random));

    return { damage, isCrit, hasAdvantage };
  };

  const handleAction = async (action: BattleAction) => {
    if (!isPlayerTurn || isProcessing || winner) return;

    if (action === "special" && playerEnergy < 30) {
      addLog("⚠️ Not enough energy for special ability!");
      return;
    }

    setIsProcessing(true);
    setPlayerDefending(false);
    
    addLog(`⚔️ Turn ${turn}: You chose ${action.toUpperCase()}!`);
    
    if (action === "attack" || action === "special") {
      const { damage, isCrit, hasAdvantage } = calculateDamage(
        playerCard,
        opponentCard,
        action,
        opponentDefending
      );
      
      if (action === "special") {
        setPlayerEnergy((e) => Math.max(0, e - 30));
        addLog(`✨ Special: ${playerCard.specialAbility}!`);
      }
      
      const newOpponentHealth = Math.max(0, opponentHealth - damage);
      setOpponentHealth(newOpponentHealth);
      showDamage(damage, isCrit, false);
      
      let damageMsg = `💥 Dealt ${damage} damage`;
      if (isCrit) damageMsg += " (CRITICAL HIT!)";
      if (hasAdvantage) damageMsg += " (SUPER EFFECTIVE!)";
      addLog(damageMsg);
      
      if (newOpponentHealth === 0) {
        setWinner("player");
        addLog("🏆 VICTORY! You won the battle!");
        onBattleEnd?.("player");
        setIsProcessing(false);
        return;
      }
    } else {
      setPlayerDefending(true);
      addLog("🛡️ You fortified your defense!");
    }

    setPlayerEnergy((e) => Math.min(100, e + 15));
    setIsPlayerTurn(false);
    
    await new Promise((resolve) => setTimeout(resolve, 1200));
    
    setOpponentDefending(false);
    const opponentAction: BattleAction =
      opponentEnergy >= 30 && Math.random() > 0.6
        ? "special"
        : Math.random() > 0.25
        ? "attack"
        : "defend";
    
    addLog(`👾 Opponent uses ${opponentAction.toUpperCase()}!`);
    
    if (opponentAction === "attack" || opponentAction === "special") {
      if (opponentAction === "special") {
        setOpponentEnergy((e) => Math.max(0, e - 30));
        addLog(`✨ ${opponentCard.specialAbility}!`);
      }

      const { damage, isCrit, hasAdvantage } = calculateDamage(
        opponentCard,
        playerCard,
        opponentAction,
        playerDefending
      );

      const newPlayerHealth = Math.max(0, playerHealth - damage);
      setPlayerHealth(newPlayerHealth);
      showDamage(damage, isCrit, true);
      
      let damageMsg = `💔 Took ${damage} damage`;
      if (isCrit) damageMsg += " (CRITICAL!)";
      if (hasAdvantage) damageMsg += " (SUPER EFFECTIVE!)";
      addLog(damageMsg);
      
      if (newPlayerHealth === 0) {
        setWinner("opponent");
        addLog("💀 DEFEAT! Opponent won the battle!");
        onBattleEnd?.("opponent");
        setIsProcessing(false);
        return;
      }
    } else {
      setOpponentDefending(true);
      addLog("🛡️ Opponent is defending!");
    }

    setOpponentEnergy((e) => Math.min(100, e + 15));

    if (turn >= maxTurns) {
      const finalWinner = playerHealth > opponentHealth ? "player" : "opponent";
      setWinner(finalWinner);
      addLog(`⏱️ Time's up! ${finalWinner === "player" ? "You won" : "Opponent won"} by health!`);
      onBattleEnd?.(finalWinner);
    } else {
      setTurn(turn + 1);
      setIsPlayerTurn(true);
    }
    
    setIsProcessing(false);
  };

  return (
    <div className="space-y-6 relative">
      {winner === "player" && (
        <div className="absolute inset-0 z-50 pointer-events-none">
          <ParticleEffect type="victory" color="cyan" />
        </div>
      )}
      
      <div className="flex items-center justify-center gap-4 flex-wrap">
        <Badge variant="secondary" className="font-mono" data-testid="badge-turn">
          Turn {turn}/{maxTurns}
        </Badge>
        {isPlayerTurn && !winner && (
          <Badge variant="default" className="animate-glow-pulse" data-testid="badge-your-turn">
            Your Turn
          </Badge>
        )}
        {winner && (
          <Badge
            variant={winner === "player" ? "default" : "destructive"}
            className="text-lg px-4 py-2 animate-slide-up"
            data-testid="badge-winner"
          >
            {winner === "player" ? "🏆 VICTORY!" : "💀 DEFEAT"}
          </Badge>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-xl font-bold text-foreground">Your Card</h3>
            <Badge variant="default" data-testid="badge-player-level">
              LVL {playerCard.level}
            </Badge>
          </div>
          <HealthBar health={playerHealth} maxHealth={100} color="chart-3" label="HP" />
          <EnergyBar energy={playerEnergy} maxEnergy={100} />
          {playerDefending && (
            <Badge variant="default" className="w-full justify-center py-2">
              🛡️ DEFENDING
            </Badge>
          )}
          <div className="relative">
            <NFTCard card={playerCard} showStats />
            {damageNumbers
              .filter((d) => d.isPlayer)
              .map((d) => (
                <div
                  key={d.id}
                  className={`absolute top-0 left-1/2 -translate-x-1/2 text-4xl font-bold ${
                    d.isCrit ? "text-chart-4" : "text-destructive"
                  } animate-damage-float pointer-events-none`}
                  style={{
                    textShadow: d.isCrit
                      ? "0 0 20px rgba(251, 191, 36, 1), 0 0 40px rgba(251, 191, 36, 0.5)"
                      : "0 0 10px rgba(239, 68, 68, 0.8)",
                  }}
                >
                  {d.isCrit && "✨"}-{d.damage}
                </div>
              ))}
          </div>
        </div>

        <div className="flex flex-col items-center justify-center space-y-6">
          <div className="relative w-32 h-32">
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-chart-2 to-destructive rounded-full blur-2xl opacity-60 animate-glow-pulse" />
            <div className="absolute inset-0 flex items-center justify-center">
              <Swords className="w-20 h-20 text-primary animate-float drop-shadow-[0_0_15px_rgba(0,255,255,0.8)]" />
            </div>
          </div>
          
          <div className="text-center">
            <h2 className="font-display text-5xl font-bold text-foreground mb-2">VS</h2>
            <p className="text-muted-foreground text-sm">
              {isPlayerTurn && !winner ? "Choose your move" : isProcessing ? "Processing..." : ""}
            </p>
          </div>

          {!winner && (
            <div className="flex flex-col gap-3 w-full max-w-xs">
              <Button
                size="lg"
                variant="destructive"
                onClick={() => handleAction("attack")}
                disabled={!isPlayerTurn || isProcessing}
                className="w-full text-base"
                data-testid="button-attack"
              >
                <Zap className="mr-2" />
                Attack
              </Button>
              <Button
                size="lg"
                variant="default"
                onClick={() => handleAction("defend")}
                disabled={!isPlayerTurn || isProcessing}
                className="w-full text-base"
                data-testid="button-defend"
              >
                <Shield className="mr-2" />
                Defend
              </Button>
              <Button
                size="lg"
                variant="secondary"
                onClick={() => handleAction("special")}
                disabled={!isPlayerTurn || isProcessing || playerEnergy < 30}
                className="w-full text-base relative"
                data-testid="button-special"
              >
                <Sparkles className="mr-2" />
                Special Ability
                <Badge variant="outline" className="ml-2 text-xs">
                  30 ⚡
                </Badge>
              </Button>
            </div>
          )}
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-xl font-bold text-foreground">Opponent</h3>
            <Badge variant="secondary" data-testid="badge-opponent-level">
              LVL {opponentCard.level}
            </Badge>
          </div>
          <HealthBar health={opponentHealth} maxHealth={100} color="destructive" label="HP" />
          <EnergyBar energy={opponentEnergy} maxEnergy={100} />
          {opponentDefending && (
            <Badge variant="secondary" className="w-full justify-center py-2">
              🛡️ DEFENDING
            </Badge>
          )}
          <div className="relative">
            <NFTCard card={opponentCard} showStats />
            {damageNumbers
              .filter((d) => !d.isPlayer)
              .map((d) => (
                <div
                  key={d.id}
                  className={`absolute top-0 left-1/2 -translate-x-1/2 text-4xl font-bold ${
                    d.isCrit ? "text-chart-4" : "text-destructive"
                  } animate-damage-float pointer-events-none`}
                  style={{
                    textShadow: d.isCrit
                      ? "0 0 20px rgba(251, 191, 36, 1), 0 0 40px rgba(251, 191, 36, 0.5)"
                      : "0 0 10px rgba(239, 68, 68, 0.8)",
                  }}
                >
                  {d.isCrit && "✨"}-{d.damage}
                </div>
              ))}
          </div>
        </div>
      </div>

      <Card className="p-4 bg-card/50 backdrop-blur-sm max-h-48 overflow-y-auto">
        <h4 className="font-display font-bold mb-3 text-foreground flex items-center gap-2" data-testid="text-battle-log">
          <Swords className="w-4 h-4" />
          Battle Log
        </h4>
        <div className="space-y-1.5 text-sm font-mono">
          {battleLog.map((log, i) => (
            <div key={i} className="text-muted-foreground animate-slide-up">
              {log}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function HealthBar({
  health,
  maxHealth,
  color,
  label,
}: {
  health: number;
  maxHealth: number;
  color: string;
  label: string;
}) {
  const percentage = (health / maxHealth) * 100;

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-semibold text-foreground">{label}</span>
        <span className="font-mono font-bold text-foreground" data-testid="text-health">
          {health}/{maxHealth}
        </span>
      </div>
      <div className="h-5 bg-black/40 rounded-full overflow-hidden border-2 border-primary/30 relative">
        <div
          className={`h-full bg-${color} transition-all duration-500 relative`}
          style={{ width: `${percentage}%` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-glow-pulse" />
        </div>
      </div>
    </div>
  );
}

function EnergyBar({ energy, maxEnergy }: { energy: number; maxEnergy: number }) {
  const percentage = (energy / maxEnergy) * 100;

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-semibold text-foreground">⚡ Energy</span>
        <span className="font-mono font-bold text-foreground">{energy}/{maxEnergy}</span>
      </div>
      <div className="h-3 bg-black/40 rounded-full overflow-hidden border border-chart-4/40">
        <div
          className="h-full bg-gradient-to-r from-chart-4 to-primary transition-all duration-500"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
