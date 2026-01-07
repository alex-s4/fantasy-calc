import { useState } from 'react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Trophy, Clock, ArrowRightLeft, Copy, Share2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function TimeConverterPage() {
  const { toast } = useToast();
  const [time, setTime] = useState('');
  
  const calculateDecimal = () => {
    if (!time) return '0.00';
    if (!time.includes(':')) {
      const minutes = Number(time);
      return isNaN(minutes) ? '0.00' : minutes.toFixed(2);
    }
    const [minutesStr, secondsStr] = time.split(':');
    const minutes = Number(minutesStr || 0);
    const seconds = Number(secondsStr || 0);
    if (isNaN(minutes) || isNaN(seconds)) return '0.00';
    const decimalSeconds = seconds / 60;
    return (minutes + decimalSeconds).toFixed(2);
  };

  const decimalValue = calculateDecimal();

  const copyToClipboard = () => {
    navigator.clipboard.writeText(decimalValue);
    toast({
      title: "Copied!",
      description: `${decimalValue} copied to clipboard.`,
    });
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
              <Link href="/mma"><Button variant="ghost">MMA</Button></Link>
              <Link href="/boxing"><Button variant="ghost">Boxing</Button></Link>
              <Link href="/time-converter"><Button variant="secondary" className="bg-primary text-white">Time Converter</Button></Link>
            </div>
          </div>
          <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/10">
            <Clock className="w-8 h-8 text-primary" />
            <div>
              <p className="text-sm text-muted-foreground uppercase tracking-wider">Decimal Value</p>
              <div className="text-3xl font-bold font-mono text-white glow-text">{decimalValue}</div>
            </div>
          </div>
        </header>

        <div className="max-w-xl mx-auto">
          <Card className="glass-panel p-8 space-y-8">
            <div className="flex items-center gap-3">
              <ArrowRightLeft className="w-6 h-6 text-primary" />
              <h2 className="text-2xl font-bold text-white uppercase italic">Time to Decimal</h2>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="time-input" className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Time (MM:SS)</Label>
                <Input
                  id="time-input"
                  placeholder="5:30"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="bg-black/40 border-white/10 text-2xl h-16 text-center font-mono focus:border-primary"
                />
                <p className="text-xs text-muted-foreground italic">Format: Minutes:Seconds (e.g. 5:30 = 5.50)</p>
              </div>

              <div className="pt-4">
                <Button 
                  onClick={copyToClipboard} 
                  size="lg" 
                  className="w-full text-lg h-14 bg-primary hover:bg-primary/90"
                >
                  <Share2 className="w-5 h-5 mr-2" />
                  Copy Decimal Result
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
