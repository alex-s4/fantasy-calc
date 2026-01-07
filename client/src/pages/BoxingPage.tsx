import { useState } from "react";
import { Link } from "wouter";
import { StatInput } from "@/components/StatInput";
import { ScoreBreakdown } from "@/components/ScoreBreakdown";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Trophy, Share2, Activity, Zap, Target, Shield, Sword, RotateCcw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import logoPng from "@assets/generated_images/minimalist_single-color_sports_vector_logo.png";

const BOXING_RULES = {
  punchesLanded: 0.5,
  knockdowns: 12,
  knockedDown: -12,
};

const FIGHT_CONCLUSION_RULES = {
  round12: 100,
  round36: 75,
  round710: 50,
  round1112: 25,
  decision: 20,
  none: 0,
};

export default function BoxingPage() {
  const { toast } = useToast();
  const [hideZeros, setHideZeros] = useState(false);
  const [stats, setStats] = useState({
    punchesLanded: 0,
    knockdowns: 0,
    knockedDown: 0,
  });
  const [conclusion, setConclusion] =
    useState<keyof typeof FIGHT_CONCLUSION_RULES>("none");

  const calculateScore = () => {
    const baseScore = Object.entries(stats).reduce((acc, [key, val]) => {
      return acc + val * BOXING_RULES[key as keyof typeof BOXING_RULES];
    }, 0);
    return baseScore + FIGHT_CONCLUSION_RULES[conclusion];
  };

  const currentScore = calculateScore();

  const generateBreakdownText = () => {
    const lines = Object.entries(stats).map(([key, val]) => {
      const label = key
        .replace(/([A-Z])/g, " $1")
        .replace(/^./, (s) => s.toUpperCase());
      const multiplier = BOXING_RULES[key as keyof typeof BOXING_RULES];
      return { label, multiplier, value: val };
    });

    if (conclusion !== "none" || !hideZeros) {
      const labelMap: Record<string, string> = {
        round12: "Rounds 1-2 Win",
        round36: "Rounds 3-6 Win",
        round710: "Rounds 7-10 Win",
        round1112: "Rounds 11-12 Win",
        decision: "Decision Win",
        none: "Draw/Loss",
      };
      lines.push({
        label: labelMap[conclusion],
        multiplier: FIGHT_CONCLUSION_RULES[conclusion],
        value: 1,
      });
    }

    const displayLines = hideZeros ? lines.filter((l) => l.value !== 0) : lines;
    const formattedLines = displayLines.map(
      (l) =>
        `${l.value} ${l.label} (${l.multiplier} pts) = ${(l.value * l.multiplier).toFixed(1)}`,
    );
    formattedLines.push("", `Total Fantasy Score = ${currentScore.toFixed(1)}`);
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
                <Button variant="ghost">Tennis</Button>
              </Link>
              <Link href="/mma">
                <Button variant="ghost">MMA</Button>
              </Link>
              <Link href="/boxing">
                <Button variant="secondary" className="bg-primary text-white">
                  Boxing
                </Button>
              </Link>
              <Link href="/time-converter">
                <Button variant="ghost">Time Converter</Button>
              </Link>
            </div>
          </div>
          <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/10">
            <div className="p-3 bg-primary/20 rounded-xl text-primary">
              <Trophy className="w-8 h-8 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground uppercase tracking-wider">
                Current Score
              </p>
              <div className="text-3xl font-bold font-mono text-white glow-text">
                {currentScore.toFixed(1)}
              </div>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card className="glass-panel p-6">
              <div className="flex items-center justify-between mb-8 gap-3">
                <div className="flex items-center gap-3">
                  <Shield className="w-6 h-6 text-primary" />
                  <h2 className="text-2xl font-bold text-white uppercase italic">
                    Boxing Stats
                  </h2>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setStats({
                      punchesLanded: 0,
                      knockdowns: 0,
                      knockedDown: 0,
                    });
                    setConclusion("none");
                  }}
                  className="h-8 border-white/10 hover:bg-white/5"
                >
                  <RotateCcw className="w-3 h-3 mr-2" />
                  Clear
                </Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <StatInput
                  label="Punches Landed"
                  multiplier={0.5}
                  value={stats.punchesLanded}
                  onChangeValue={(v) =>
                    setStats((s) => ({ ...s, punchesLanded: v }))
                  }
                  icon={<Zap className="w-4 h-4" />}
                />
                <StatInput
                  label="Knockdowns"
                  multiplier={12}
                  value={stats.knockdowns}
                  onChangeValue={(v) =>
                    setStats((s) => ({ ...s, knockdowns: v }))
                  }
                  icon={<Zap className="w-4 h-4" />}
                />
                <StatInput
                  label="Knocked Down"
                  multiplier={-12}
                  value={stats.knockedDown}
                  onChangeValue={(v) =>
                    setStats((s) => ({ ...s, knockedDown: v }))
                  }
                  icon={<Shield className="w-4 h-4" />}
                  className="[&_input]:text-red-400 [&_label]:text-red-400/80"
                />
                <div className="space-y-4 p-4 bg-white/5 rounded-xl border border-white/10">
                  <Label className="text-sm text-muted-foreground uppercase tracking-wider">
                    Fight Conclusion Bonus
                  </Label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
                    {[
                      { id: "round12", label: "Rounds 1-2 Win", pts: 100 },
                      { id: "round36", label: "Rounds 3-6 Win", pts: 75 },
                      { id: "round710", label: "Rounds 7-10 Win", pts: 50 },
                      { id: "round1112", label: "Rounds 11-12 Win", pts: 25 },
                      { id: "decision", label: "Decision Win", pts: 20 },
                      { id: "none", label: "Draw/Loss", pts: 0 },
                    ].map((opt) => (
                      <div key={opt.id} className="flex items-center space-x-2">
                        <input
                          type="radio"
                          id={opt.id}
                          name="conclusion"
                          className="w-4 h-4 border-white/20 text-primary focus:ring-primary bg-transparent"
                          checked={conclusion === opt.id}
                          onChange={() => setConclusion(opt.id as any)}
                        />
                        <Label
                          htmlFor={opt.id}
                          className="text-sm cursor-pointer flex justify-between w-full"
                        >
                          <span>{opt.label}</span>
                          <span className="text-primary font-mono">
                            +{opt.pts}
                          </span>
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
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
                    id="hide-zeros-boxing"
                    checked={hideZeros}
                    onCheckedChange={(v) => setHideZeros(!!v)}
                  />
                  <Label
                    htmlFor="hide-zeros-boxing"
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
                  stats={{
                    ...stats,
                    conclusion: FIGHT_CONCLUSION_RULES[conclusion],
                  }}
                  rules={{
                    ...BOXING_RULES,
                    conclusion: 1,
                  }}
                />
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
