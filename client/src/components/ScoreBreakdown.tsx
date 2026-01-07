import { useState } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

interface BreakdownProps {
  stats: Record<string, number>;
  rules: Record<string, number>;
}

export function ScoreBreakdown({ stats, rules }: BreakdownProps) {
  const [hideZeros, setHideZeros] = useState(false);

  const data = Object.entries(stats)
    .map(([key, value]) => {
      const multiplier = rules[key];
      const points = value * multiplier;

      // Use distinct colors for different stats
      const colors: Record<string, string> = {
        // Basketball
        points: "#F97316",
        rebounds: "#3B82F6",
        assists: "#10B981",
        blocks: "#8B5CF6",
        steals: "#EC4899",
        turnovers: "#EF4444",
        // Baseball Hitter
        single: "#3B82F6",
        double: "#10B981",
        triple: "#F59E0B",
        homeRun: "#F97316",
        runScored: "#EC4899",
        rbi: "#8B5CF6",
        walk: "#06B6D4",
        hbp: "#6366F1",
        stolenBase: "#14B8A6",
        // Baseball Pitcher
        win: "#F97316",
        qualityStart: "#F59E0B",
        strikeout: "#10B981",
        outRecorded: "#3B82F6",
        earnedRun: "#EF4444",
      };

      const label = key
        .replace(/([A-Z])/g, " $1")
        .replace(/^./, (str) => str.toUpperCase());

      return {
        name: label,
        value: points,
        color: colors[key] || "#94A3B8",
      };
    })
    .filter((d) => d.value !== 0);

  const positiveData = data.filter((d) => d.value > 0);
  const negativeData = data.filter((d) => d.value < 0);

  const totalScore = data.reduce((acc, curr) => acc + curr.value, 0);

  const displayPositiveData = hideZeros ? positiveData : positiveData; // Already filtered for non-zero above
  // Actually, the request is for the display list below the chart.
  // The 'data' variable is already filtered for `d.value !== 0`.
  // Wait, if hideZeros is checked, we should filter. But wait, the previous code ALREADY filtered them out: `.filter(d => d.value !== 0);`

  // Let's re-read the code.
  // line 47: `.filter(d => d.value !== 0);`
  // This means 0 values are ALWAYS removed from the breakdown currently.
  // I should change this logic so it depends on the checkbox.

  const allData = Object.entries(stats).map(([key, value]) => {
    const multiplier = rules[key];
    const points = value * multiplier;

    const colors: Record<string, string> = {
      points: "#F97316",
      rebounds: "#3B82F6",
      assists: "#10B981",
      blocks: "#8B5CF6",
      steals: "#EC4899",
      turnovers: "#EF4444",
      single: "#3B82F6",
      double: "#10B981",
      triple: "#F59E0B",
      homeRun: "#F97316",
      runScored: "#EC4899",
      rbi: "#8B5CF6",
      walk: "#06B6D4",
      hbp: "#6366F1",
      stolenBase: "#14B8A6",
      win: "#F97316",
      qualityStart: "#F59E0B",
      strikeout: "#10B981",
      outRecorded: "#3B82F6",
      earnedRun: "#EF4444",
    };

    const label = key
      .replace(/([A-Z])/g, " $1")
      .replace(/^./, (str) => str.toUpperCase());
    return { name: label, value: points, color: colors[key] || "#94A3B8" };
  });

  const filteredData = hideZeros
    ? allData.filter((d) => d.value !== 0)
    : allData;
  const chartData = allData.filter((d) => d.value > 0);

  const totalScoreCalc = allData.reduce((acc, curr) => acc + curr.value, 0);

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center space-x-2 mb-4">
        <Checkbox
          id="hide-zeros"
          checked={hideZeros}
          onCheckedChange={(checked) => setHideZeros(!!checked)}
          className="border-white/20 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
        />
        <Label
          htmlFor="hide-zeros"
          className="text-sm text-muted-foreground cursor-pointer"
        >
          Hide 0 values
        </Label>
      </div>

      <div className="flex-1 min-h-[180px] relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={70}
              paddingAngle={5}
              dataKey="value"
              stroke="none"
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: "#18181b",
                border: "1px solid #27272a",
                borderRadius: "8px",
              }}
              itemStyle={{ color: "#fff" }}
              formatter={(value: number) => value.toFixed(1)}
            />
          </PieChart>
        </ResponsiveContainer>

        {/* Center Score */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center">
            <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-widest block mb-0.5">
              Total
            </span>
            <span className="text-3xl font-bold font-display glow-text text-white">
              {totalScoreCalc.toFixed(1)}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 mt-4 max-h-[140px] overflow-y-auto pr-2 custom-scrollbar">
        {filteredData
          .filter((d) => d.value >= 0)
          .map((item) => (
            <div
              key={item.name}
              className="flex items-center justify-between text-sm px-3 py-2 rounded-lg bg-white/5 border border-white/5"
            >
              <div className="flex items-center gap-2 overflow-hidden">
                <div
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-muted-foreground truncate">
                  {item.name}
                </span>
              </div>
              <span className="font-mono font-medium text-white shrink-0 ml-1">
                {item.value.toFixed(1)}
              </span>
            </div>
          ))}
        {filteredData
          .filter((d) => d.value < 0)
          .map((item) => (
            <div
              key={item.name}
              className="flex items-center justify-between text-sm px-3 py-2 rounded-lg bg-red-500/10 border border-red-500/20 col-span-2"
            >
              <div className="flex items-center gap-2 overflow-hidden">
                <div className="w-2 h-2 rounded-full bg-red-500 shrink-0" />
                <span className="text-red-400 truncate">{item.name}</span>
              </div>
              <span className="font-mono font-medium text-red-400 shrink-0 ml-1">
                {item.value.toFixed(1)}
              </span>
            </div>
          ))}
      </div>
    </div>
  );
}
