import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { motion } from 'framer-motion';

interface BreakdownProps {
  stats: {
    points: number;
    rebounds: number;
    assists: number;
    blocks: number;
    steals: number;
    turnovers: number;
  };
}

export function ScoreBreakdown({ stats }: BreakdownProps) {
  const data = [
    { name: 'Points', value: stats.points * 1, color: '#F97316' }, // Primary Orange
    { name: 'Rebounds', value: stats.rebounds * 1.2, color: '#3B82F6' }, // Blue
    { name: 'Assists', value: stats.assists * 1.5, color: '#10B981' }, // Emerald
    { name: 'Blocks', value: stats.blocks * 3, color: '#8B5CF6' }, // Violet
    { name: 'Steals', value: stats.steals * 3, color: '#EC4899' }, // Pink
  ].filter(d => d.value > 0);

  const turnoversPenalty = stats.turnovers * 1;
  const totalScore = data.reduce((acc, curr) => acc + curr.value, 0) - turnoversPenalty;

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 min-h-[200px] relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
              stroke="none"
            >
              {data.map((entry, index) => (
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

      <div className="grid grid-cols-2 gap-2 mt-4">
        {data.map((item) => (
          <div key={item.name} className="flex items-center justify-between text-sm px-3 py-2 rounded-lg bg-white/5 border border-white/5">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
              <span className="text-muted-foreground">{item.name}</span>
            </div>
            <span className="font-mono font-medium text-white">{item.value.toFixed(1)}</span>
          </div>
        ))}
        {turnoversPenalty > 0 && (
          <div className="flex items-center justify-between text-sm px-3 py-2 rounded-lg bg-red-500/10 border border-red-500/20 col-span-2">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-red-500" />
              <span className="text-red-400">Turnovers</span>
            </div>
            <span className="font-mono font-medium text-red-400">-{turnoversPenalty.toFixed(1)}</span>
          </div>
        )}
      </div>
    </div>
  );
}
