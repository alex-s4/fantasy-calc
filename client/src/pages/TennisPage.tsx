import { useState } from "react";
import { Link } from "wouter";
import { StatInput } from "@/components/StatInput";
import { ScoreBreakdown } from "@/components/ScoreBreakdown";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Trophy, Share2, Activity, Zap, Target, RotateCcw, CircleDot } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import logoPng from "@assets/generated_images/minimalist_single-color_sports_vector_logo.png";

const TENNIS_RULES = {
  ace: 0.5,
  doubleFault: -0.5,
  gameWon: 1,
  gameLost: -1,
  setWon: 3,
  setLost: -3,
};

export default function TennisPage() {
  const { toast } = useToast();
  const [hideZeros, setHideZeros] = useState(false);
  const [stats, setStats] = useState({
    ace: 0,
    doubleFault: 0,
    gameWon: 0,
    gameLost: 0,
    setWon: 0,
    setLost: 0,
  });

  const calculateScore = () => {
    const baseScore = 10; // PrizePicks tennis baseline
    const performanceScore = Object.entries(stats).reduce((acc, [key, val]) => {
      return acc + val * TENNIS_RULES[key as keyof typeof TENNIS_RULES];
    }, 0);
    return baseScore + performanceScore;
  };

  const currentScore = calculateScore();

  const generateBreakdownText = () => {
    const lines = [
      { label: "Match Played", multiplier: 10, value: 1, pointsLabel: "pts" },
    ];

    Object.entries(stats).forEach(([key, val]) => {
      const label = key
        .replace(/([A-Z])/g, " $1")
        .replace(/^./, (s) => s.toUpperCase());
      const multiplier = TENNIS_RULES[key as keyof typeof TENNIS_RULES];
      const pointsLabel = Math.abs(multiplier) === 1 ? "pt" : "pts";
      lines.push({ label, multiplier, value: val, pointsLabel });
    });

    const displayLines = hideZeros ? lines.filter((l) => l.value !== 0) : lines;
    const formattedLines = displayLines.map((l) =>
      l.label === "Starting Baseline"
        ? `${l.label} = ${l.value.toFixed(1)} pts`
        : `${l.value} ${l.label} (${l.multiplier} ${l.pointsLabel}) = ${(l.value * l.multiplier).toFixed(2)}`,
    );

    formattedLines.push("", `Total Fantasy Score = ${currentScore.toFixed(2)}`);
    return formattedLines.join("\n");
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generateBreakdownText());
    toast({ title: "Copied!", description: "Breakdown copied to clipboard." });
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gray-900 via-[#0a0a0a] to-black p-4 md:p-8 lg:p-12">
      <div className="max-w-7xl mx-auto space-y-8">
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
                <Button variant="ghost">Basketball</Button>
              </Link>
              <Link href="/baseball">
                <Button variant="ghost">Baseball</Button>
              </Link>
              <Link href="/football">
                <Button variant="ghost">Football</Button>
              </Link>
              <Link href="/tennis">
                <Button variant="secondary" className="bg-primary text-white">
                  Tennis
                </Button>
              </Link>
              <Link href="/mma">
                <Button variant="ghost">MMA</Button>
              </Link>
              <Link href="/boxing">
                <Button variant="ghost">Boxing</Button>
              </Link>
              <Link href="/time-converter">
                <Button variant="ghost">Time Converter</Button>
              </Link>
            </div>
          </div>
          <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/10">
            <Trophy className="w-8 h-8 text-primary" />
            <div>
              <p className="text-sm text-muted-foreground uppercase tracking-wider">
                Current Score
              </p>
              <div className="text-3xl font-bold font-mono text-white glow-text">
                {currentScore.toFixed(2)}
              </div>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card className="glass-panel p-6">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <CircleDot className="w-6 h-6 text-primary" />
                  <h2 className="text-2xl font-bold text-white uppercase italic">
                    Match Stats
                  </h2>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    setStats({
                      ace: 0,
                      doubleFault: 0,
                      gameWon: 0,
                      gameLost: 0,
                      setWon: 0,
                      setLost: 0,
                    })
                  }
                  className="h-8 border-white/10 hover:bg-white/5"
                >
                  <RotateCcw className="w-3 h-3 mr-2" /> Clear
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <StatInput
                  label="Aces"
                  multiplier={0.5}
                  value={stats.ace}
                  onChangeValue={(v) => setStats((s) => ({ ...s, ace: v }))}
                  icon={<Zap className="w-4 h-4" />}
                />
                <StatInput
                  label="Double Faults"
                  multiplier={-0.5}
                  value={stats.doubleFault}
                  onChangeValue={(v) =>
                    setStats((s) => ({ ...s, doubleFault: v }))
                  }
                  icon={<Activity className="w-4 h-4" />}
                  className="[&_input]:text-red-400 [&_label]:text-red-400/80"
                />
                <StatInput
                  label="Games Won"
                  multiplier={1}
                  value={stats.gameWon}
                  onChangeValue={(v) => setStats((s) => ({ ...s, gameWon: v }))}
                  icon={<Target className="w-4 h-4" />}
                />
                <StatInput
                  label="Games Lost"
                  multiplier={-1}
                  value={stats.gameLost}
                  onChangeValue={(v) =>
                    setStats((s) => ({ ...s, gameLost: v }))
                  }
                  icon={<Activity className="w-4 h-4" />}
                  className="[&_input]:text-red-400 [&_label]:text-red-400/80"
                />
                <StatInput
                  label="Sets Won"
                  multiplier={3}
                  value={stats.setWon}
                  onChangeValue={(v) => setStats((s) => ({ ...s, setWon: v }))}
                  icon={<Zap className="w-4 h-4" />}
                />
                <StatInput
                  label="Sets Lost"
                  multiplier={-3}
                  value={stats.setLost}
                  onChangeValue={(v) => setStats((s) => ({ ...s, setLost: v }))}
                  icon={<Activity className="w-4 h-4" />}
                  className="[&_input]:text-red-400 [&_label]:text-red-400/80"
                />
              </div>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="glass-panel p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-white flex items-center gap-2">
                  <Activity className="w-5 h-5 text-primary" /> Breakdown
                </h3>
                <div className="flex items-center gap-2">
                  <Checkbox
                    id="hide-zeros-tennis"
                    checked={hideZeros}
                    onCheckedChange={(v) => setHideZeros(!!v)}
                  />
                  <Label
                    htmlFor="hide-zeros-tennis"
                    className="text-xs text-muted-foreground"
                  >
                    Hide 0s
                  </Label>
                </div>
              </div>
              <textarea
                readOnly
                value={generateBreakdownText()}
                className="w-full h-48 bg-black/40 border border-white/10 rounded-xl p-4 font-mono text-sm text-muted-foreground mb-4 focus:outline-none resize-none"
              />
              <Button onClick={copyToClipboard} className="w-full">
                <Share2 className="w-4 h-4 mr-2" /> Copy Breakdown
              </Button>
              <div className="h-[250px] mt-6">
                <ScoreBreakdown
                  stats={{ baseline: 10, ...stats }}
                  rules={{ baseline: 1, ...TENNIS_RULES }}
                />
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
