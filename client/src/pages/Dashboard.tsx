import { useState } from 'react';
import { useCalculations, useCreateCalculation, useDeleteCalculation } from '@/hooks/use-calculations';
import { StatInput } from '@/components/StatInput';
import { ScoreBreakdown } from '@/components/ScoreBreakdown';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { 
  Trophy, 
  History, 
  Trash2, 
  Save, 
  Dribbble, 
  Hand, 
  Share2, 
  ShieldAlert, 
  Grab, 
  Activity 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useToast } from '@/hooks/use-toast';
import { z } from 'zod';

const SCORING_RULES = {
  points: 1,
  rebounds: 1.2,
  assists: 1.5,
  blocks: 3,
  steals: 3,
  turnovers: -1,
};

export default function Dashboard() {
  const { toast } = useToast();
  const { data: history, isLoading } = useCalculations();
  const createMutation = useCreateCalculation();
  const deleteMutation = useDeleteCalculation();

  const [playerName, setPlayerName] = useState('');
  const [stats, setStats] = useState({
    points: 0,
    rebounds: 0,
    assists: 0,
    blocks: 0,
    steals: 0,
    turnovers: 0,
  });

  const generateBreakdownText = () => {
    const lines = [
      `${stats.points} Points (${SCORING_RULES.points} pt) = ${(stats.points * SCORING_RULES.points).toFixed(1)}`,
      `${stats.rebounds} Rebounds (${SCORING_RULES.rebounds} pts) = ${(stats.rebounds * SCORING_RULES.rebounds).toFixed(1)}`,
      `${stats.assists} Assists (${SCORING_RULES.assists} pts) = ${(stats.assists * SCORING_RULES.assists).toFixed(1)}`,
      `${stats.blocks} Blocks (${SCORING_RULES.blocks} pts) = ${(stats.blocks * SCORING_RULES.blocks).toFixed(1)}`,
      `${stats.steals} Steals (${SCORING_RULES.steals} pts) = ${(stats.steals * SCORING_RULES.steals).toFixed(1)}`,
      `${stats.turnovers} Turnovers (${SCORING_RULES.turnovers} pts) = ${(stats.turnovers * SCORING_RULES.turnovers).toFixed(1)}`,
      '',
      `Total Fantasy Score = ${calculateScore().toFixed(1)}`
    ];
    return lines.join('\n');
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generateBreakdownText());
    toast({
      title: "Copied!",
      description: "Breakdown copied to clipboard.",
    });
  };

  const calculateScore = () => {
    return (
      (stats.points * SCORING_RULES.points) +
      (stats.rebounds * SCORING_RULES.rebounds) +
      (stats.assists * SCORING_RULES.assists) +
      (stats.blocks * SCORING_RULES.blocks) +
      (stats.steals * SCORING_RULES.steals) +
      (stats.turnovers * SCORING_RULES.turnovers)
    );
  };

  const currentScore = calculateScore();

  const handleSave = async () => {
    if (!playerName.trim()) {
      toast({
        title: "Player Name Required",
        description: "Please enter a player name to save this calculation.",
        variant: "destructive",
      });
      return;
    }

    try {
      await createMutation.mutateAsync({
        playerName,
        ...stats,
        fantasyScore: currentScore.toFixed(2),
      });
      toast({
        title: "Saved!",
        description: `${playerName}'s score of ${currentScore.toFixed(1)} has been saved.`,
      });
      // Reset form
      setPlayerName('');
      setStats({ points: 0, rebounds: 0, assists: 0, blocks: 0, steals: 0, turnovers: 0 });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save calculation. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteMutation.mutateAsync(id);
      toast({ title: "Deleted", description: "History entry removed." });
    } catch (error) {
      toast({ title: "Error", description: "Could not delete entry.", variant: "destructive" });
    }
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gray-900 via-[#0a0a0a] to-black p-4 md:p-8 lg:p-12">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-white/10">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white font-display">
              Fantasy<span className="text-primary">Calc</span>
            </h1>
            <p className="mt-2 text-muted-foreground text-lg">
              NBA PrizePicks scoring calculator & analytics
            </p>
          </div>
          
          <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/10 backdrop-blur-sm">
            <div className="p-3 bg-primary/20 rounded-xl text-primary">
              <Trophy className="w-8 h-8" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Current Score</p>
              <div className="text-3xl font-bold font-mono text-white glow-text">
                {currentScore.toFixed(1)}
              </div>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Calculator */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="glass-panel p-6 md:p-8">
              <div className="flex items-center gap-3 mb-8">
                <Activity className="w-6 h-6 text-primary" />
                <h2 className="text-2xl font-bold text-white">Stat Entry</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                <StatInput 
                  label="Points" 
                  multiplier={SCORING_RULES.points} 
                  value={stats.points} 
                  onChangeValue={(v) => setStats(s => ({...s, points: v}))}
                  icon={<Dribbble className="w-4 h-4" />}
                />
                <StatInput 
                  label="Rebounds" 
                  multiplier={SCORING_RULES.rebounds} 
                  value={stats.rebounds} 
                  onChangeValue={(v) => setStats(s => ({...s, rebounds: v}))}
                  icon={<Grab className="w-4 h-4" />}
                />
                <StatInput 
                  label="Assists" 
                  multiplier={SCORING_RULES.assists} 
                  value={stats.assists} 
                  onChangeValue={(v) => setStats(s => ({...s, assists: v}))}
                  icon={<Share2 className="w-4 h-4" />}
                />
                <StatInput 
                  label="Blocks" 
                  multiplier={SCORING_RULES.blocks} 
                  value={stats.blocks} 
                  onChangeValue={(v) => setStats(s => ({...s, blocks: v}))}
                  icon={<Hand className="w-4 h-4" />}
                />
                <StatInput 
                  label="Steals" 
                  multiplier={SCORING_RULES.steals} 
                  value={stats.steals} 
                  onChangeValue={(v) => setStats(s => ({...s, steals: v}))}
                  icon={<ShieldAlert className="w-4 h-4" />}
                />
                <StatInput 
                  label="Turnovers" 
                  multiplier={SCORING_RULES.turnovers} 
                  value={stats.turnovers} 
                  onChangeValue={(v) => setStats(s => ({...s, turnovers: v}))}
                  className="[&_input]:text-red-400 [&_label]:text-red-400/80"
                  icon={<Activity className="w-4 h-4" />}
                />
              </div>

              <div className="flex flex-col md:flex-row gap-4 pt-6 border-t border-white/10">
                <Input
                  placeholder="Player Name (e.g. LeBron James)"
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value)}
                  className="bg-secondary/50 border-white/10 text-lg h-12"
                />
                <Button 
                  onClick={handleSave} 
                  disabled={createMutation.isPending}
                  className="h-12 px-8 text-lg font-semibold bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all duration-300"
                >
                  {createMutation.isPending ? "Saving..." : (
                    <>
                      <Save className="w-5 h-5 mr-2" />
                      Save Score
                    </>
                  )}
                </Button>
              </div>
            </Card>

            {/* History Section */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 px-2">
                <History className="w-5 h-5 text-muted-foreground" />
                <h3 className="text-xl font-bold text-white">Recent Calculations</h3>
              </div>
              
              <div className="grid gap-4">
                <AnimatePresence>
                  {isLoading ? (
                    <div className="text-center py-12 text-muted-foreground">Loading history...</div>
                  ) : history?.length === 0 ? (
                    <div className="text-center py-12 bg-card/30 rounded-2xl border border-white/5 border-dashed">
                      <p className="text-muted-foreground">No calculations saved yet.</p>
                    </div>
                  ) : (
                    history?.map((item) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="group flex items-center justify-between p-4 bg-card/40 hover:bg-card/60 border border-white/5 hover:border-primary/20 rounded-xl transition-all duration-300"
                      >
                        <div className="flex flex-col gap-1">
                          <span className="font-bold text-white text-lg">{item.playerName}</span>
                          <span className="text-xs text-muted-foreground font-mono">
                            {item.points}PTS • {item.rebounds}REB • {item.assists}AST
                          </span>
                        </div>
                        
                        <div className="flex items-center gap-6">
                          <div className="text-right">
                            <span className="block text-xs text-muted-foreground uppercase tracking-wider">Score</span>
                            <span className="text-2xl font-bold font-mono text-primary">
                              {Number(item.fantasyScore).toFixed(1)}
                            </span>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDelete(item.id)}
                            className="opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-red-400 hover:bg-red-400/10 transition-all"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </motion.div>
                    ))
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

            {/* Right Sidebar - Visualization */}
          <div className="space-y-6">
            <Card className="glass-panel p-6 sticky top-6">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Activity className="w-5 h-5 text-primary" />
                Score Breakdown
              </h3>
              
              <div className="space-y-4">
                <div className="relative">
                  <textarea
                    readOnly
                    value={generateBreakdownText()}
                    className="w-full h-48 bg-black/40 border border-white/10 rounded-xl p-4 font-mono text-sm text-muted-foreground resize-none focus:outline-none"
                  />
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={copyToClipboard}
                    className="absolute top-2 right-2 h-8 px-3 text-xs"
                  >
                    <Share2 className="w-3 h-3 mr-2" />
                    Copy
                  </Button>
                </div>

                <div className="h-[300px]">
                  {currentScore > 0 ? (
                    <ScoreBreakdown stats={stats} />
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4 opacity-50">
                      <div className="p-4 rounded-full bg-white/5">
                        <Dribbble className="w-8 h-8 text-muted-foreground" />
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Enter stats to see visualization breakdown
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </Card>

            {/* Quick Tips */}
            <div className="bg-gradient-to-br from-primary/20 to-transparent p-6 rounded-2xl border border-primary/20">
              <h4 className="font-bold text-white mb-2">Pro Tip</h4>
              <p className="text-sm text-primary-foreground/80">
                Blocks and Steals are high-value stats (3x points). Defensive players can rack up fantasy points quickly without scoring many baskets.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
