import { useState } from "react";
import { Link } from "wouter";
import { StatInput } from "@/components/StatInput";
import { ScoreBreakdown } from "@/components/ScoreBreakdown";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Trophy, History, Trash2, Save, Dribbble, Hand, Share2, ShieldAlert, Grab, Activity, RotateCcw } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import logoPng from "@assets/generated_images/minimalist_single-color_sports_vector_logo.png";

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
  const history = []; // Mock history
  const isLoading = false;

  const [stats, setStats] = useState({
    points: 0,
    rebounds: 0,
    assists: 0,
    blocks: 0,
    steals: 0,
    turnovers: 0,
  });
  const [hideZeros, setHideZeros] = useState(false);

  const generateBreakdownText = () => {
    const lines = [
      {
        label: "Points",
        multiplier: SCORING_RULES.points,
        value: stats.points,
      },
      {
        label: "Rebounds",
        multiplier: SCORING_RULES.rebounds,
        value: stats.rebounds,
      },
      {
        label: "Assists",
        multiplier: SCORING_RULES.assists,
        value: stats.assists,
      },
      {
        label: "Blocks",
        multiplier: SCORING_RULES.blocks,
        value: stats.blocks,
      },
      {
        label: "Steals",
        multiplier: SCORING_RULES.steals,
        value: stats.steals,
      },
      {
        label: "Turnovers",
        multiplier: SCORING_RULES.turnovers,
        value: stats.turnovers,
      },
    ];

    const displayLines = hideZeros ? lines.filter((l) => l.value !== 0) : lines;

    const formattedLines = displayLines.map(
      (l) =>
        `${l.value} ${l.label} (${l.multiplier} ${Math.abs(l.multiplier) === 1 ? "pt" : "pts"}) = ${(l.value * l.multiplier).toFixed(1)}`,
    );

    formattedLines.push(
      "",
      `Total Fantasy Score = ${calculateScore().toFixed(1)}`,
    );
    return formattedLines.join("\n");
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
      stats.points * SCORING_RULES.points +
      stats.rebounds * SCORING_RULES.rebounds +
      stats.assists * SCORING_RULES.assists +
      stats.blocks * SCORING_RULES.blocks +
      stats.steals * SCORING_RULES.steals +
      stats.turnovers * SCORING_RULES.turnovers
    );
  };

  const currentScore = calculateScore();

  const handleDelete = async (id: number) => {
    toast({
      title: "Note",
      description: "Backend functionality has been removed.",
    });
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gray-900 via-[#0a0a0a] to-black p-4 md:p-8 lg:p-12">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-white/10">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-4">
              <img src={logoPng} alt="GT Fantasy Calc Logo" className="w-12 h-12 rounded-xl object-contain border border-white/10 p-1 bg-white/5" />
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white font-display uppercase italic">
                GT FANTASY<span className="text-primary ml-2">CALC</span>
              </h1>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link href="/">
                <Button
                  variant="secondary"
                  className="bg-primary text-white hover:bg-primary/90"
                >
                  Basketball
                </Button>
              </Link>
              <Link href="/baseball">
                <Button
                  variant="ghost"
                  className="text-muted-foreground hover:text-white"
                >
                  Baseball
                </Button>
              </Link>
              <Link href="/football">
                <Button
                  variant="ghost"
                  className="text-muted-foreground hover:text-white"
                >
                  Football
                </Button>
              </Link>
              <Link href="/tennis">
                <Button
                  variant="ghost"
                  className="text-muted-foreground hover:text-white"
                >
                  Tennis
                </Button>
              </Link>
              <Link href="/mma">
                <Button
                  variant="ghost"
                  className="text-muted-foreground hover:text-white"
                >
                  MMA
                </Button>
              </Link>
              <Link href="/boxing">
                <Button
                  variant="ghost"
                  className="text-muted-foreground hover:text-white"
                >
                  Boxing
                </Button>
              </Link>
              <Link href="/time-converter">
                <Button
                  variant="ghost"
                  className="text-muted-foreground hover:text-white"
                >
                  Time Converter
                </Button>
              </Link>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/10 backdrop-blur-sm">
            <div className="p-3 bg-primary/20 rounded-xl text-primary">
              <Trophy className="w-8 h-8" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                Current Score
              </p>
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
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <Activity className="w-6 h-6 text-primary" />
                  <h2 className="text-2xl font-bold text-white uppercase italic">
                    Stat Entry
                  </h2>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    setStats({
                      points: 0,
                      rebounds: 0,
                      assists: 0,
                      blocks: 0,
                      steals: 0,
                      turnovers: 0,
                    })
                  }
                  className="h-8 border-white/10 hover:bg-white/5"
                >
                  <RotateCcw className="w-3 h-3 mr-2" />
                  Clear
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                <StatInput
                  label="Points"
                  multiplier={SCORING_RULES.points}
                  value={stats.points}
                  onChangeValue={(v) => setStats((s) => ({ ...s, points: v }))}
                  icon={<Dribbble className="w-4 h-4" />}
                />
                <StatInput
                  label="Rebounds"
                  multiplier={SCORING_RULES.rebounds}
                  value={stats.rebounds}
                  onChangeValue={(v) =>
                    setStats((s) => ({ ...s, rebounds: v }))
                  }
                  icon={<Grab className="w-4 h-4" />}
                />
                <StatInput
                  label="Assists"
                  multiplier={SCORING_RULES.assists}
                  value={stats.assists}
                  onChangeValue={(v) => setStats((s) => ({ ...s, assists: v }))}
                  icon={<Share2 className="w-4 h-4" />}
                />
                <StatInput
                  label="Blocks"
                  multiplier={SCORING_RULES.blocks}
                  value={stats.blocks}
                  onChangeValue={(v) => setStats((s) => ({ ...s, blocks: v }))}
                  icon={<Hand className="w-4 h-4" />}
                />
                <StatInput
                  label="Steals"
                  multiplier={SCORING_RULES.steals}
                  value={stats.steals}
                  onChangeValue={(v) => setStats((s) => ({ ...s, steals: v }))}
                  icon={<ShieldAlert className="w-4 h-4" />}
                />
                <StatInput
                  label="Turnovers"
                  multiplier={SCORING_RULES.turnovers}
                  value={stats.turnovers}
                  onChangeValue={(v) =>
                    setStats((s) => ({ ...s, turnovers: v }))
                  }
                  className="[&_input]:text-red-400 [&_label]:text-red-400/80"
                  icon={<Activity className="w-4 h-4" />}
                />
              </div>
            </Card>
          </div>

          {/* Right Sidebar - Visualization */}
          <div className="space-y-6">
            <Card className="glass-panel p-6 sticky top-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Activity className="w-5 h-5 text-primary" />
                  Score Breakdown
                </h3>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="hide-zeros-main"
                    checked={hideZeros}
                    onCheckedChange={(v) => setHideZeros(!!v)}
                    className="border-white/20 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                  />
                  <Label
                    htmlFor="hide-zeros-main"
                    className="text-xs text-muted-foreground cursor-pointer"
                  >
                    Hide 0s
                  </Label>
                </div>
              </div>

              <div className="space-y-4">
                <textarea
                  readOnly
                  value={generateBreakdownText()}
                  className="w-full h-48 bg-black/40 border border-white/10 rounded-xl p-4 font-mono text-sm text-muted-foreground mb-4 focus:outline-none resize-none"
                />
                <Button onClick={copyToClipboard} className="w-full">
                  <Share2 className="w-4 h-4 mr-2" /> Copy Breakdown
                </Button>

                <div className="h-[300px]">
                  {currentScore !== 0 ? (
                    <ScoreBreakdown stats={stats} rules={SCORING_RULES} />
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
                Blocks and Steals are high-value stats (3x points). Defensive
                players can rack up fantasy points quickly without scoring many
                baskets.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
