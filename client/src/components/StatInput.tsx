import React from 'react';
import { cn } from "@/lib/utils";
import { Minus, Plus } from "lucide-react";

interface StatInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  multiplier: number;
  value: number;
  onChangeValue: (val: number) => void;
  icon?: React.ReactNode;
}

export function StatInput({ 
  label, 
  multiplier, 
  value, 
  onChangeValue, 
  className,
  icon,
  ...props 
}: StatInputProps) {
  const handleIncrement = () => onChangeValue(value + 1);
  const handleDecrement = () => onChangeValue(Math.max(0, value - 1));

  return (
    <div className={cn("flex flex-col space-y-2 group", className)}>
      <div className="flex justify-between items-center px-1">
        <label className="text-sm font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-2">
          {icon}
          {label}
        </label>
        <span className="text-xs font-mono text-primary bg-primary/10 px-2 py-0.5 rounded-full">
          x{multiplier}
        </span>
      </div>
      
      <div className="relative flex items-center bg-secondary/50 rounded-xl border border-white/5 hover:border-primary/50 transition-colors focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 p-1">
        <button
          type="button"
          onClick={handleDecrement}
          className="p-3 text-muted-foreground hover:text-white hover:bg-white/5 rounded-lg transition-colors active:scale-95"
        >
          <Minus className="w-4 h-4" />
        </button>

        <input
          type="number"
          min="0"
          step="any"
          placeholder="0"
          className="w-full text-center bg-transparent border-none text-2xl font-bold font-mono focus:ring-0 p-0 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none placeholder:text-muted-foreground/30"
          value={value === 0 ? '' : value}
          onChange={(e) => {
            const val = e.target.value === '' ? 0 : parseFloat(e.target.value);
            onChangeValue(Math.max(0, val || 0));
          }}
          {...props}
        />

        <button
          type="button"
          onClick={handleIncrement}
          className="p-3 text-muted-foreground hover:text-white hover:bg-white/5 rounded-lg transition-colors active:scale-95"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
