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
  Zap,
  Target,
  Shield,
  Sword
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const MMA_RULES = {
  significantStrikes: 0.5,
  takedowns: 5,
  knockdowns: 10,
  submissionAttempt: 4,
  win: 30,
  finishBonus: 60
};

export default function MMAPage() {
  const { toast } = useToast();
  const [hideZeros, setHideZeros] = useState(false);
  const [stats, setStats] = useState({
    significantStrikes: 0,
    takedowns: 0,
    knockdowns: 0,
    submissionAttempt: 0,
    win: 0,
    finishBonus: 0
  });

  const calculateScore = () => {
    return Object.entries(stats).reduce((acc, [key, val]) => {
      return acc + (val * MMA_RULES[key as keyof typeof MMA_RULES]);
    }, 0);
  };

  const currentScore = calculateScore();

  const generateBreakdownText = () => {
    const lines = Object.entries(stats).map(([key, val]) => {
      const label = key.replace(/([A-Z])/g, ' $1').replace(/^./, s => s.toUpperCase());
      const multiplier = MMA_RULES[key as keyof typeof MMA_RULES];
      return { label, multiplier, value: val };
    });

    const displayLines = hideZeros ? lines.filter(l => l.value !== 0) : lines;
    const formattedLines = displayLines.map(l => 
      `${l.value} ${l.label} (${l.multiplier} pts) = ${(l.value * l.multiplier).toFixed(1)}`
    );
    formattedLines.push('', `Total Fantasy Score = ${currentScore.toFixed(1)}`);
    return formattedLines.join('\n');
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generateBreakdownText());
    toast({ title: "Copied!", description: "Breakdown copied to clipboard." });
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gray-900 via-[#0a0a0a] to-black p-4 md:p-8 lg:p-12">
      <div className="max-w-7xl mx-auto space-y-8">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-white/10">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white font-display uppercase italic">
              GT FANTASY<span className="text-primary ml-2">CALC</span>
            </h1>
            <div className="flex flex-wrap gap-2 mt-4">
              <Link href="/"><Button variant="ghost">Basketball</Button></Link>
              <Link href="/baseball"><Button variant="ghost">Baseball</Button></Link>
              <Link href="/football"><Button variant="ghost">Football</Button></Link>
              <Link href="/mma"><Button variant="secondary" className="bg-primary text-white">MMA</Button></Link>
              <Link href="/boxing"><Button variant="ghost">Boxing</Button></Link>
            </div>
          </div>
          <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/10">
            <Trophy className="w-8 h-8 text-primary" />
            <div>
              <p className="text-sm text-muted-foreground uppercase tracking-wider">Current Score</p>
              <div className="text-3xl font-bold font-mono text-white glow-text">{currentScore.toFixed(1)}</div>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card className="glass-panel p-6">
              <h2 className="text-2xl font-bold text-white uppercase italic mb-8 flex items-center gap-3">
                <Sword className="w-6 h-6 text-primary" /> Fight Stats
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <StatInput label="Sig. Strikes" multiplier={0.5} value={stats.significantStrikes} onChangeValue={(v) => setStats(s => ({...s, significantStrikes: v}))} icon={<Zap className="w-4 h-4" />} />
                <StatInput label="Takedowns" multiplier={5} value={stats.takedowns} onChangeValue={(v) => setStats(s => ({...s, takedowns: v}))} icon={<Target className="w-4 h-4" />} />
                <StatInput label="Knockdowns" multiplier={10} value={stats.knockdowns} onChangeValue={(v) => setStats(s => ({...s, knockdowns: v}))} icon={<Zap className="w-4 h-4" />} />
                <StatInput label="Sub. Attempt" multiplier={4} value={stats.submissionAttempt} onChangeValue={(v) => setStats(s => ({...s, submissionAttempt: v}))} icon={<Target className="w-4 h-4" />} />
                <div className="space-y-4 p-4 bg-white/5 rounded-xl border border-white/10">
                  <Label className="text-sm text-muted-foreground uppercase tracking-wider">Outcome Bonuses</Label>
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="win-bonus">Win Bonus (+30)</Label>
                      <Checkbox id="win-bonus" checked={stats.win === 1} onCheckedChange={(v) => setStats(s => ({...s, win: v ? 1 : 0}))} />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="finish-bonus">Finish Bonus (+60)</Label>
                      <Checkbox id="finish-bonus" checked={stats.finishBonus === 1} onCheckedChange={(v) => setStats(s => ({...s, finishBonus: v ? 1 : 0}))} />
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
          <div className="space-y-6">
            <Card className="glass-panel p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-white flex items-center gap-2"><Activity className="w-5 h-5 text-primary" /> Breakdown</h3>
                <div className="flex items-center gap-2">
                  <Checkbox id="hide-zeros-mma" checked={hideZeros} onCheckedChange={(v) => setHideZeros(!!v)} />
                  <Label htmlFor="hide-zeros-mma" className="text-xs text-muted-foreground">Hide 0s</Label>
                </div>
              </div>
              <textarea readOnly value={generateBreakdownText()} className="w-full h-48 bg-black/40 border border-white/10 rounded-xl p-4 font-mono text-sm text-muted-foreground mb-4" />
              <Button onClick={copyToClipboard} className="w-full"><Share2 className="w-4 h-4 mr-2" /> Copy Breakdown</Button>
              <div className="h-[250px] mt-6">
                <ScoreBreakdown stats={stats} rules={MMA_RULES} />
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
