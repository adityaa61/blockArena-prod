import { useState } from "react";
import { useLocation } from "wouter";
import { useGame, opponentCards } from "@/contexts/GameContext";
import BattleArena from "@/components/BattleArena";
import NFTCard from "@/components/NFTCard";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Swords, ArrowLeft, RefreshCw } from "lucide-react";

export default function Battle() {
  const [, setLocation] = useLocation();
  const { playerCard, opponentCard, setPlayerCard, setOpponentCard, cards } = useGame();
  const [battleStarted, setBattleStarted] = useState(false);
  const [battleComplete, setBattleComplete] = useState(false);
  const [winner, setWinner] = useState<"player" | "opponent" | null>(null);
  const [showPlayerSelection, setShowPlayerSelection] = useState(!playerCard);
  const [showOpponentSelection, setShowOpponentSelection] = useState(!opponentCard);

  const handleBattleEnd = (battleWinner: "player" | "opponent") => {
    setWinner(battleWinner);
    setBattleComplete(true);
  };

  const handleStartNewBattle = () => {
    setBattleStarted(false);
    setBattleComplete(false);
    setWinner(null);
  };

  const handleStartBattle = () => {
    if (playerCard && opponentCard) {
      setBattleStarted(true);
      setShowPlayerSelection(false);
      setShowOpponentSelection(false);
    }
  };

  const canStartBattle = playerCard && opponentCard;

  return (
    <div className="min-h-screen py-24 px-4">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={() => setLocation("/inventory")} data-testid="button-back">
            <ArrowLeft className="mr-2" />
            Back to Inventory
          </Button>
        </div>

        {!battleStarted ? (
          <div className="max-w-7xl mx-auto space-y-8">
            <div className="text-center space-y-4">
              <h1 className="font-display text-5xl font-bold text-foreground">
                Battle Arena
              </h1>
              <p className="text-xl text-muted-foreground">
                Choose your fighter and opponent
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card className="p-6 bg-card/50 backdrop-blur-sm space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-2xl font-bold text-foreground">Your Character</h3>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowPlayerSelection(!showPlayerSelection)}
                    data-testid="button-change-player"
                  >
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Change
                  </Button>
                </div>

                {playerCard && !showPlayerSelection ? (
                  <div className="max-w-xs mx-auto">
                    <NFTCard card={playerCard} showStats />
                  </div>
                ) : (
                  <div className="space-y-4">
                    <p className="text-muted-foreground text-center">Select your battle character</p>
                    <div className="grid grid-cols-2 gap-4 max-h-96 overflow-y-auto">
                      {cards.map((card) => (
                        <div
                          key={card.id}
                          className="cursor-pointer transition-transform hover:scale-105"
                          onClick={() => {
                            setPlayerCard(card);
                            setShowPlayerSelection(false);
                          }}
                          data-testid={`card-player-${card.id}`}
                        >
                          <NFTCard card={card} />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </Card>

              <Card className="p-6 bg-card/50 backdrop-blur-sm space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-2xl font-bold text-foreground">Opponent</h3>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowOpponentSelection(!showOpponentSelection)}
                    data-testid="button-change-opponent"
                  >
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Change
                  </Button>
                </div>

                {opponentCard && !showOpponentSelection ? (
                  <div className="max-w-xs mx-auto">
                    <NFTCard card={opponentCard} showStats />
                  </div>
                ) : (
                  <div className="space-y-4">
                    <p className="text-muted-foreground text-center">Select your opponent</p>
                    <div className="grid grid-cols-2 gap-4 max-h-96 overflow-y-auto">
                      {opponentCards.map((card) => (
                        <div
                          key={card.id}
                          className="cursor-pointer transition-transform hover:scale-105"
                          onClick={() => {
                            setOpponentCard(card);
                            setShowOpponentSelection(false);
                          }}
                          data-testid={`card-opponent-${card.id}`}
                        >
                          <NFTCard card={card} />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </Card>
            </div>

            <Card className="p-8 text-center space-y-6 bg-card/50 backdrop-blur-sm">
              <div className="space-y-4 text-left bg-black/20 rounded-lg p-6">
                <h4 className="font-display font-bold text-foreground">Battle Rules:</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>⚔️ 5 turns to defeat your opponent</li>
                  <li>🎯 Use Attack, Defend, or Special abilities</li>
                  <li>✨ Special abilities cost 30 energy</li>
                  <li>💥 Critical hits deal massive damage</li>
                  <li>🔥 Element advantages increase damage by 30%</li>
                  <li>🏆 Winner gains XP recorded on-chain</li>
                </ul>
              </div>

              <Button
                size="lg"
                onClick={handleStartBattle}
                disabled={!canStartBattle}
                className="w-full text-lg py-6"
                data-testid="button-start-battle"
              >
                <Swords className="mr-2 h-5 w-5" />
                {canStartBattle ? "Start Battle" : "Select Both Characters First"}
              </Button>
              {canStartBattle && (
                <Badge variant="default" className="text-sm">
                  {playerCard.name} vs {opponentCard.name}
                </Badge>
              )}
            </Card>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="font-display text-4xl font-bold text-foreground mb-2">
                Battle in Progress
              </h2>
              <p className="text-muted-foreground">
                {playerCard?.name} vs {opponentCard?.name}
              </p>
            </div>

            {playerCard && opponentCard && (
              <BattleArena
                playerCard={playerCard}
                opponentCard={opponentCard}
                onBattleEnd={handleBattleEnd}
              />
            )}

            {battleComplete && (
              <div className="text-center space-y-4">
                <Card className="max-w-md mx-auto p-6 bg-card/50 backdrop-blur-sm">
                  <h3 className="font-display text-2xl font-bold mb-4 text-foreground">
                    {winner === "player" ? "Victory!" : "Defeat"}
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    {winner === "player"
                      ? "+50 XP earned • Transaction recorded on-chain"
                      : "Better luck next time • Try again with a different strategy"}
                  </p>
                  <div className="flex gap-4">
                    <Button
                      variant="outline"
                      className="flex-1"
                      onClick={handleStartNewBattle}
                      data-testid="button-new-battle"
                    >
                      New Battle
                    </Button>
                    <Button
                      variant="default"
                      className="flex-1"
                      onClick={() => setLocation("/inventory")}
                      data-testid="button-inventory"
                    >
                      View Inventory
                    </Button>
                  </div>
                </Card>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
