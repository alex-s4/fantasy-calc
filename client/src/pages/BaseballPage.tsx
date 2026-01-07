import { useState } from 'react';
import { Link } from 'wouter';
import { StatInput } from '@/components/StatInput';
import { ScoreBreakdown } from '@/components/ScoreBreakdown';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { 
  Trophy, 
  Share2, 
  Activity,
  User,
  Zap,
  Star,
  Target,
  Flag,
  RotateCcw
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useToast } from '@/hooks/use-toast';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const HITTER_RULES = {
  single: 3,
  double: 5,
  triple: 8,
  homeRun: 10,
  runScored: 2,
  rbi: 2,
  walk: 2,
  hbp: 2,
  stolenBase: 5,
};

const PITCHER_RULES = {
  win: 6,
  qualityStart: 4,
  strikeout: 3,
  outRecorded: 1,
  earnedRun: -3,
};

export default function BaseballPage() {
  const { toast } = useToast();
  const [mode, setMode] = useState<'hitter' | 'pitcher'>('hitter');
  
  const [hitterStats, setHitterStats] = useState({
    single: 0,
    double: 0,
    triple: 0,
    homeRun: 0,
    runScored: 0,
    rbi: 0,
    walk: 0,
    hbp: 0,
    stolenBase: 0,
  });

  const [pitcherStats, setPitcherStats] = useState({
    win: 0,
    strikeout: 0,
    inningsPitched: 0,
    earnedRun: 0,
  });
  const [hideZeros, setHideZeros] = useState(false);

  const calculateHitterScore = () => {
    return Object.entries(hitterStats).reduce((acc, [key, val]) => {
      return acc + (val * HITTER_RULES[key as keyof typeof HITTER_RULES]);
    }, 0);
  };

  const calculatePitcherScore = () => {
    const fullInnings = Math.floor(pitcherStats.inningsPitched);
    const fractionalInnings = Math.round((pitcherStats.inningsPitched - fullInnings) * 10);
    const outs = (fullInnings * 3) + fractionalInnings;
    
    const isQualityStart = outs >= 18 && pitcherStats.earnedRun <= 3;
    const baseScore = (pitcherStats.win * PITCHER_RULES.win) +
                     (pitcherStats.strikeout * PITCHER_RULES.strikeout) +
                     (outs * PITCHER_RULES.outRecorded) +
                     (pitcherStats.earnedRun * PITCHER_RULES.earnedRun);
    return baseScore + (isQualityStart ? PITCHER_RULES.qualityStart : 0);
  };

  const currentScore = mode === 'hitter' ? calculateHitterScore() : calculatePitcherScore();

  const generateBreakdownText = () => {
    const rules = mode === 'hitter' ? HITTER_RULES : PITCHER_RULES;
    const stats = mode === 'hitter' ? hitterStats : pitcherStats;
    
    let lines: { label: string; multiplier: number; value: number; pointsLabel: string }[] = Object.entries(stats)
      .map(([key, val]) => {
        let label = key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
        let multiplier = (rules as any)[key];
        let value = val;

        if (key === 'inningsPitched') {
          label = 'Out';
          multiplier = 1; // 1 Out = 1 pt
          const fullInnings = Math.floor(val);
          const fractionalInnings = Math.round((val - fullInnings) * 10);
          value = (fullInnings * 3) + fractionalInnings;
        }

        const pointsLabel = Math.abs(multiplier) === 1 ? 'pt' : 'pts';
        return { label, multiplier, value, pointsLabel };
      });

    if (mode === 'pitcher') {
      const outs = pitcherStats.inningsPitched * 3;
      const isQualityStart = outs >= 18 && pitcherStats.earnedRun <= 3;
      if (isQualityStart || !hideZeros) {
        lines.push({ 
          label: 'Quality Start', 
          multiplier: PITCHER_RULES.qualityStart, 
          value: isQualityStart ? 1 : 0, 
          pointsLabel: 'pts' 
        });
      }
    }

    const displayLines = hideZeros ? lines.filter(l => l.value !== 0) : lines;

    const formattedLines = displayLines.map(l => 
      `${l.value} ${l.label} (${l.multiplier} ${l.pointsLabel}) = ${(l.value * l.multiplier).toFixed(1)}`
    );
    
    formattedLines.push('', `Total Fantasy Score = ${currentScore.toFixed(1)}`);
    return formattedLines.join('\n');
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
            <div>
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white font-display uppercase italic">
                GT FANTASY<span className="text-primary ml-2">CALC</span>
              </h1>
              {/* <p className="mt-2 text-muted-foreground text-lg">
                Baseball PrizePicks scoring calculator
              </p> */}
            </div>
            <div className="flex flex-wrap gap-2">
              <Link href="/">
                <Button variant="ghost" className="text-muted-foreground hover:text-white">
                  Basketball
                </Button>
              </Link>
              <Link href="/baseball">
                <Button variant="secondary" className="bg-primary text-white hover:bg-primary/90">
                  Baseball
                </Button>
              </Link>
              <Link href="/football">
                <Button variant="ghost" className="text-muted-foreground hover:text-white">
                  Football
                </Button>
              </Link>
              <Link href="/mma">
                <Button variant="ghost" className="text-muted-foreground hover:text-white">
                  MMA
                </Button>
              </Link>
              <Link href="/boxing">
                <Button variant="ghost" className="text-muted-foreground hover:text-white">
                  Boxing
                </Button>
              </Link>
              <Link href="/time-converter">
                <Button variant="ghost" className="text-muted-foreground hover:text-white">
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
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Current Score</p>
              <div className="text-3xl font-bold font-mono text-white glow-text">
                {currentScore.toFixed(1)}
              </div>
            </div>
          </div>
        </header>

        <Tabs defaultValue="hitter" onValueChange={(v) => setMode(v as 'hitter' | 'pitcher')} className="w-full">
          <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto mb-8 bg-white/5 border border-white/10 h-14 p-1">
            <TabsTrigger value="hitter" className="text-lg font-bold data-[state=active]:bg-primary data-[state=active]:text-white">
              <User className="w-5 h-5 mr-2" />
              HITTERS
            </TabsTrigger>
            <TabsTrigger value="pitcher" className="text-lg font-bold data-[state=active]:bg-primary data-[state=active]:text-white">
              <Zap className="w-5 h-5 mr-2" />
              PITCHERS
            </TabsTrigger>
          </TabsList>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <Card className="glass-panel p-6 md:p-8">
              <div className="flex items-center justify-between mb-8 gap-3">
                <div className="flex items-center gap-3">
                  <Activity className="w-6 h-6 text-primary" />
                  <h2 className="text-2xl font-bold text-white uppercase italic">{mode} Stat Entry</h2>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setHitterStats({
                      single: 0,
                      double: 0,
                      triple: 0,
                      homeRun: 0,
                      runScored: 0,
                      rbi: 0,
                      walk: 0,
                      hbp: 0,
                      stolenBase: 0,
                    });
                    setPitcherStats({
                      win: 0,
                      strikeout: 0,
                      inningsPitched: 0,
                      earnedRun: 0,
                    });
                  }}
                  className="h-8 border-white/10 hover:bg-white/5"
                >
                  <RotateCcw className="w-3 h-3 mr-2" />
                  Clear
                </Button>
              </div>

                <TabsContent value="hitter" className="mt-0">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <StatInput label="Single" multiplier={HITTER_RULES.single} value={hitterStats.single} onChangeValue={(v) => setHitterStats(s => ({...s, single: v}))} icon={<Target className="w-4 h-4" />} />
                    <StatInput label="Double" multiplier={HITTER_RULES.double} value={hitterStats.double} onChangeValue={(v) => setHitterStats(s => ({...s, double: v}))} icon={<Target className="w-4 h-4" />} />
                    <StatInput label="Triple" multiplier={HITTER_RULES.triple} value={hitterStats.triple} onChangeValue={(v) => setHitterStats(s => ({...s, triple: v}))} icon={<Target className="w-4 h-4" />} />
                    <StatInput label="Home Run" multiplier={HITTER_RULES.homeRun} value={hitterStats.homeRun} onChangeValue={(v) => setHitterStats(s => ({...s, homeRun: v}))} icon={<Star className="w-4 h-4" />} />
                    <StatInput label="Run Scored" multiplier={HITTER_RULES.runScored} value={hitterStats.runScored} onChangeValue={(v) => setHitterStats(s => ({...s, runScored: v}))} icon={<Flag className="w-4 h-4" />} />
                    <StatInput label="RBI" multiplier={HITTER_RULES.rbi} value={hitterStats.rbi} onChangeValue={(v) => setHitterStats(s => ({...s, rbi: v}))} icon={<Activity className="w-4 h-4" />} />
                    <StatInput label="Walk (BB)" multiplier={HITTER_RULES.walk} value={hitterStats.walk} onChangeValue={(v) => setHitterStats(s => ({...s, walk: v}))} icon={<Activity className="w-4 h-4" />} />
                    <StatInput label="Hit by Pitch" multiplier={HITTER_RULES.hbp} value={hitterStats.hbp} onChangeValue={(v) => setHitterStats(s => ({...s, hbp: v}))} icon={<Activity className="w-4 h-4" />} />
                    <StatInput label="Stolen Base" multiplier={HITTER_RULES.stolenBase} value={hitterStats.stolenBase} onChangeValue={(v) => setHitterStats(s => ({...s, stolenBase: v}))} icon={<Zap className="w-4 h-4" />} />
                  </div>
                </TabsContent>

                <TabsContent value="pitcher" className="mt-0">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="flex flex-col space-y-3 p-5 bg-white/5 rounded-xl border border-white/10 h-full justify-center">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="win-checkbox" className="text-base font-bold text-white flex items-center gap-2 cursor-pointer">
                          <Trophy className="w-5 h-5 text-primary" />
                          Win
                        </Label>
                        <Checkbox 
                          id="win-checkbox" 
                          checked={pitcherStats.win === 1}
                          onCheckedChange={(checked) => setPitcherStats(s => ({...s, win: checked ? 1 : 0}))}
                          className="h-6 w-6 border-white/20 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                        />
                      </div>
                      <p className="text-sm text-primary font-bold">+6.0 pts</p>
                    </div>

                    <div className="flex flex-col space-y-2 p-4 bg-white/5 rounded-xl border border-white/10 h-full justify-center opacity-75 grayscale-[0.5]">
                      <div className="flex items-center justify-between">
                        <div className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                          <Star className="w-4 h-4" />
                          Quality Start
                        </div>
                        <div className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                          (() => {
                            const fullInnings = Math.floor(pitcherStats.inningsPitched);
                            const fractionalInnings = Math.round((pitcherStats.inningsPitched - fullInnings) * 10);
                            const outs = (fullInnings * 3) + fractionalInnings;
                            return outs >= 18 && pitcherStats.earnedRun <= 3;
                          })() 
                            ? "bg-primary/20 text-primary border border-primary/20" 
                            : "bg-white/5 text-muted-foreground border border-white/10"
                        }`}>
                          {(() => {
                            const fullInnings = Math.floor(pitcherStats.inningsPitched);
                            const fractionalInnings = Math.round((pitcherStats.inningsPitched - fullInnings) * 10);
                            const outs = (fullInnings * 3) + fractionalInnings;
                            return outs >= 18 && pitcherStats.earnedRun <= 3;
                          })() ? "Active" : "Auto"}
                        </div>
                      </div>
                      <p className="text-xs text-muted-foreground">Auto-calculates at 6+ IP & ≤3 ER</p>
                    </div>

                    <StatInput label="Strikeout" multiplier={PITCHER_RULES.strikeout} value={pitcherStats.strikeout} onChangeValue={(v) => setPitcherStats(s => ({...s, strikeout: v}))} icon={<Zap className="w-4 h-4" />} />
                    <StatInput label="Innings Pitched (3 Outs)" multiplier={3} value={pitcherStats.inningsPitched} onChangeValue={(v) => setPitcherStats(s => ({...s, inningsPitched: v}))} icon={<Target className="w-4 h-4" />} />
                    <StatInput label="Earned Run" multiplier={PITCHER_RULES.earnedRun} value={pitcherStats.earnedRun} onChangeValue={(v) => setPitcherStats(s => ({...s, earnedRun: v}))} className="[&_input]:text-red-400 [&_label]:text-red-400/80" icon={<RotateCcw className="w-4 h-4" />} />
                  </div>
                </TabsContent>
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
                      id="hide-zeros-baseball" 
                      checked={hideZeros} 
                      onCheckedChange={(v) => setHideZeros(!!v)}
                      className="border-white/20 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                    />
                    <Label htmlFor="hide-zeros-baseball" className="text-xs text-muted-foreground cursor-pointer">
                      Hide 0s
                    </Label>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="relative">
                    <textarea
                      readOnly
                      value={generateBreakdownText()}
                      className="w-full h-64 bg-black/40 border border-white/10 rounded-xl p-4 font-mono text-sm text-muted-foreground resize-none focus:outline-none"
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
                    {currentScore !== 0 ? (
                      <ScoreBreakdown 
                        stats={mode === 'hitter' 
                          ? hitterStats 
                          : (() => {
                              const fullInnings = Math.floor(pitcherStats.inningsPitched);
                              const fractionalInnings = Math.round((pitcherStats.inningsPitched - fullInnings) * 10);
                              const outs = (fullInnings * 3) + fractionalInnings;
                              return {
                                ...pitcherStats,
                                inningsPitched: outs, // Convert to outs for the breakdown display
                                qualityStart: (outs >= 18 && pitcherStats.earnedRun <= 3) ? 1 : 0
                              };
                            })()
                        } 
                        rules={mode === 'hitter' 
                          ? HITTER_RULES 
                          : {
                              ...PITCHER_RULES,
                              inningsPitched: 1 // 1 Out = 1 pt
                            }
                        } 
                      />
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
                <h4 className="font-bold text-white mb-2">MLB Pro Tip</h4>
                <p className="text-sm text-primary-foreground/80">
                  {/* {mode === 'hitter' 
                    ? "Triples and Stolen Bases are high-value offensive stats. Speed players often have higher ceilings on PrizePicks."
                    : "Pitcher volume is key. Each out recorded adds up, making starters who go deep into games extremely valuable."} */}
                </p>
              </div>
            </div>
          </div>
        </Tabs>
      </div>
    </div>
  );
}
