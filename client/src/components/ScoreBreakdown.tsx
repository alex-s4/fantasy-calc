import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface BreakdownProps {
  stats: Record<string, number>;
  rules: Record<string, number>;
}

export function ScoreBreakdown({ stats, rules }: BreakdownProps) {
  const data = Object.entries(stats)
    .map(([key, value]) => {
      const multiplier = rules[key];
      const points = value * multiplier;
      
      // Use distinct colors for different stats
      const colors: Record<string, string> = {
        // Basketball
        points: '#F97316',
        rebounds: '#3B82F6',
        assists: '#10B981',
        blocks: '#8B5CF6',
        steals: '#EC4899',
        turnovers: '#EF4444',
        // Baseball Hitter
        single: '#3B82F6',
        double: '#10B981',
        triple: '#F59E0B',
        homeRun: '#F97316',
        runScored: '#EC4899',
        rbi: '#8B5CF6',
        walk: '#06B6D4',
        hbp: '#6366F1',
        stolenBase: '#14B8A6',
        // Baseball Pitcher
        win: '#F97316',
        qualityStart: '#F59E0B',
        strikeout: '#10B981',
        outRecorded: '#3B82F6',
        earnedRun: '#EF4444'
      };

      const label = key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
      
      return { 
        name: label, 
        value: points, 
        color: colors[key] || '#94A3B8'
      };
    })
    .filter(d => d.value !== 0);

  const positiveData = data.filter(d => d.value > 0);
  const negativeData = data.filter(d => d.value < 0);
  
  const totalScore = data.reduce((acc, curr) => acc + curr.value, 0);

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 min-h-[200px] relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={positiveData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
              stroke="none"
            >
              {positiveData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '8px' }}
              itemStyle={{ color: '#fff' }}
              formatter={(value: number) => value.toFixed(1)}
            />
          </PieChart>
        </ResponsiveContainer>
        
        {/* Center Score */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center">
            <span className="text-xs text-muted-foreground font-medium uppercase tracking-widest block mb-1">Total</span>
            <span className="text-4xl font-bold font-display glow-text text-white">
              {totalScore.toFixed(1)}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 mt-4 max-h-[150px] overflow-y-auto pr-2 custom-scrollbar">
        {positiveData.map((item) => (
          <div key={item.name} className="flex items-center justify-between text-sm px-3 py-2 rounded-lg bg-white/5 border border-white/5">
            <div className="flex items-center gap-2 overflow-hidden">
              <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
              <span className="text-muted-foreground truncate">{item.name}</span>
            </div>
            <span className="font-mono font-medium text-white shrink-0 ml-1">{item.value.toFixed(1)}</span>
          </div>
        ))}
        {negativeData.map((item) => (
          <div key={item.name} className="flex items-center justify-between text-sm px-3 py-2 rounded-lg bg-red-500/10 border border-red-500/20 col-span-2">
            <div className="flex items-center gap-2 overflow-hidden">
              <div className="w-2 h-2 rounded-full bg-red-500 shrink-0" />
              <span className="text-red-400 truncate">{item.name}</span>
            </div>
            <span className="font-mono font-medium text-red-400 shrink-0 ml-1">{item.value.toFixed(1)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
