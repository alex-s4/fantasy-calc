import { useState } from "react";
import { Link } from "wouter";
import { StatInput } from "@/components/StatInput";
import { ScoreBreakdown } from "@/components/ScoreBreakdown";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Trophy, Share2, Activity, Zap, Target, ArrowUpCircle, ShieldAlert, RotateCcw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import logoPng from "@assets/generated_images/minimalist_single-color_sports_vector_logo.png";

const FOOTBALL_RULES = {
  passingYards: 0.04,
  passingTouchdowns: 4,
  passingInterceptions: -1,
  rushingYards: 0.1,
  rushingTouchdowns: 6,
  receptions: 1,
  receivingYards: 0.1,
  receivingTouchdowns: 6,
  fumblesLost: -1,
  twoPointConversions: 2,
};

export default function FootballPage() {
  const { toast } = useToast();
  const [hideZeros, setHideZeros] = useState(false);

  const [stats, setStats] = useState({
    passingYards: 0,
    passingTouchdowns: 0,
    passingInterceptions: 0,
    rushingYards: 0,
    rushingTouchdowns: 0,
    receptions: 0,
    receivingYards: 0,
    receivingTouchdowns: 0,
    fumblesLost: 0,
    twoPointConversions: 0,
  });

  const calculateScore = () => {
    return Object.entries(stats).reduce((acc, [key, val]) => {
      return acc + val * FOOTBALL_RULES[key as keyof typeof FOOTBALL_RULES];
    }, 0);
  };

  const currentScore = calculateScore();

  const generateBreakdownText = () => {
    const lines: {
      label: string;
      multiplier: number;
      value: number;
      pointsLabel: string;
    }[] = Object.entries(stats).map(([key, val]) => {
      const label = key
        .replace(/([A-Z])/g, " $1")
        .replace(/^./, (str) => str.toUpperCase());
      const multiplier = FOOTBALL_RULES[key as keyof typeof FOOTBALL_RULES];
      const pointsLabel = Math.abs(multiplier) === 1 ? "pt" : "pts";
      return { label, multiplier, value: val, pointsLabel };
    });

    const displayLines = hideZeros ? lines.filter((l) => l.value !== 0) : lines;

    const formattedLines = displayLines.map(
      (l) =>
        `${l.value} ${l.label} (${l.multiplier} ${l.pointsLabel}) = ${(l.value * l.multiplier).toFixed(2)}`,
    );

    formattedLines.push("", `Total Fantasy Score = ${currentScore.toFixed(2)}`);
    return formattedLines.join("\n");
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generateBreakdownText());
    toast({
      title: "Copied!",
      description: "Breakdown copied to clipboard.",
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
                  variant="ghost"
                  className="text-muted-foreground hover:text-white"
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
                  variant="secondary"
                  className="bg-primary text-white hover:bg-primary/90"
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
                {currentScore.toFixed(2)}
              </div>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card className="glass-panel p-6 md:p-8">
              <div className="flex items-center justify-between mb-8 gap-3">
                <div className="flex items-center gap-3">
                  <Activity className="w-6 h-6 text-primary" />
                  <h2 className="text-2xl font-bold text-white uppercase italic">
                    Offensive Stat Entry
                  </h2>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    setStats({
                      passingYards: 0,
                      passingTouchdowns: 0,
                      passingInterceptions: 0,
                      rushingYards: 0,
                      rushingTouchdowns: 0,
                      receptions: 0,
                      receivingYards: 0,
                      receivingTouchdowns: 0,
                      fumblesLost: 0,
                      twoPointConversions: 0,
                    })
                  }
                  className="h-8 border-white/10 hover:bg-white/5"
                >
                  <RotateCcw className="w-3 h-3 mr-2" />
                  Clear
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <StatInput
                  label="Passing Yds"
                  multiplier={FOOTBALL_RULES.passingYards}
                  value={stats.passingYards}
                  onChangeValue={(v) =>
                    setStats((s) => ({ ...s, passingYards: v }))
                  }
                  icon={<Target className="w-4 h-4" />}
                />
                <StatInput
                  label="Passing TD"
                  multiplier={FOOTBALL_RULES.passingTouchdowns}
                  value={stats.passingTouchdowns}
                  onChangeValue={(v) =>
                    setStats((s) => ({ ...s, passingTouchdowns: v }))
                  }
                  icon={<Zap className="w-4 h-4" />}
                />
                <StatInput
                  label="Interceptions"
                  multiplier={FOOTBALL_RULES.passingInterceptions}
                  value={stats.passingInterceptions}
                  onChangeValue={(v) =>
                    setStats((s) => ({ ...s, passingInterceptions: v }))
                  }
                  icon={<ShieldAlert className="w-4 h-4" />}
                  className="[&_input]:text-red-400 [&_label]:text-red-400/80"
                />

                <StatInput
                  label="Rushing Yds"
                  multiplier={FOOTBALL_RULES.rushingYards}
                  value={stats.rushingYards}
                  onChangeValue={(v) =>
                    setStats((s) => ({ ...s, rushingYards: v }))
                  }
                  icon={<Target className="w-4 h-4" />}
                />
                <StatInput
                  label="Rushing TD"
                  multiplier={FOOTBALL_RULES.rushingTouchdowns}
                  value={stats.rushingTouchdowns}
                  onChangeValue={(v) =>
                    setStats((s) => ({ ...s, rushingTouchdowns: v }))
                  }
                  icon={<Zap className="w-4 h-4" />}
                />
                <StatInput
                  label="2pt Conv"
                  multiplier={FOOTBALL_RULES.twoPointConversions}
                  value={stats.twoPointConversions}
                  onChangeValue={(v) =>
                    setStats((s) => ({ ...s, twoPointConversions: v }))
                  }
                  icon={<ArrowUpCircle className="w-4 h-4" />}
                />

                <StatInput
                  label="Receptions"
                  multiplier={FOOTBALL_RULES.receptions}
                  value={stats.receptions}
                  onChangeValue={(v) =>
                    setStats((s) => ({ ...s, receptions: v }))
                  }
                  icon={<Activity className="w-4 h-4" />}
                />
                <StatInput
                  label="Receiving Yds"
                  multiplier={FOOTBALL_RULES.receivingYards}
                  value={stats.receivingYards}
                  onChangeValue={(v) =>
                    setStats((s) => ({ ...s, receivingYards: v }))
                  }
                  icon={<Target className="w-4 h-4" />}
                />
                <StatInput
                  label="Receiving TD"
                  multiplier={FOOTBALL_RULES.receivingTouchdowns}
                  value={stats.receivingTouchdowns}
                  onChangeValue={(v) =>
                    setStats((s) => ({ ...s, receivingTouchdowns: v }))
                  }
                  icon={<Zap className="w-4 h-4" />}
                />

                <StatInput
                  label="Fumbles Lost"
                  multiplier={FOOTBALL_RULES.fumblesLost}
                  value={stats.fumblesLost}
                  onChangeValue={(v) =>
                    setStats((s) => ({ ...s, fumblesLost: v }))
                  }
                  icon={<RotateCcw className="w-4 h-4" />}
                  className="[&_input]:text-red-400 [&_label]:text-red-400/80"
                />
              </div>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="glass-panel p-6 sticky top-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Activity className="w-5 h-5 text-primary" />
                  Score Breakdown
                </h3>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="hide-zeros-football"
                    checked={hideZeros}
                    onCheckedChange={(v) => setHideZeros(!!v)}
                    className="border-white/20 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                  />
                  <Label
                    htmlFor="hide-zeros-football"
                    className="text-xs text-muted-foreground cursor-pointer"
                  >
                    Hide 0s
                  </Label>
                </div>
              </div>
              <div className="space-y-4">
              <textarea readOnly value={generateBreakdownText()} className="w-full h-48 bg-black/40 border border-white/10 rounded-xl p-4 font-mono text-sm text-muted-foreground mb-4 focus:outline-none resize-none" />
              <Button onClick={copyToClipboard} className="w-full"><Share2 className="w-4 h-4 mr-2" /> Copy Breakdown</Button>
                <div className="h-[300px]">
                  {currentScore !== 0 ? (
                    <ScoreBreakdown stats={stats} rules={FOOTBALL_RULES} />
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4 opacity-50">
                      <div className="p-4 rounded-full bg-white/5">
                        <Activity className="w-8 h-8 text-muted-foreground" />
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Enter stats to see visualization breakdown
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </Card>

            <div className="bg-gradient-to-br from-primary/20 to-transparent p-6 rounded-2xl border border-primary/20">
              {/* <h4 className="font-bold text-white mb-2">NFL Pro Tip</h4>
              <p className="text-sm text-primary-foreground/80">
                PrizePicks uses full PPR (1 point per reception). Pass-catching running backs and volume receivers can accumulate high fantasy scores even without touchdowns.
              </p> */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
