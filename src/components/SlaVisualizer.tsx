"use client"

import * as React from 'react';
import { cn } from '@/lib/utils';

interface SlaVisualizerProps {
  achieved: number;
  target: number;
  isPassing: boolean;
}

export function SlaVisualizer({ achieved, target, isPassing }: SlaVisualizerProps) {
  // We use a logarithmic-like scale or localized zoom for the 90-100% range to make shifts visible
  // Mapping 90% to 0 and 100% to 100
  const normalizedAchieved = Math.max(0, Math.min(100, (achieved - 90) * 10));
  const normalizedTarget = Math.max(0, Math.min(100, (target - 90) * 10));

  return (
    <div className="space-y-8 relative px-2">
      <div className="relative h-6 w-full bg-muted/30 rounded-full border border-border/50 overflow-hidden shadow-inner">
        {/* Background Track Highlights */}
        <div className="absolute inset-0 flex">
           {[...Array(10)].map((_, i) => (
             <div key={i} className="flex-1 border-r border-white/5 last:border-0" />
           ))}
        </div>

        {/* Achieved Bar */}
        <div 
          className={cn(
            "h-full transition-all duration-1000 ease-in-out relative group",
            isPassing ? "bg-primary shadow-[0_0_20px_rgba(143,112,255,0.4)]" : "bg-destructive/80 shadow-[0_0_20px_rgba(239,68,68,0.2)]"
          )}
          style={{ width: `${normalizedAchieved}%` }}
        >
          {/* Animated shimmer */}
          <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] animate-[shimmer_3s_infinite]" />
        </div>

        {/* Target Line Marker */}
        <div 
          className="absolute top-0 bottom-0 w-[2px] bg-secondary z-10 transition-all duration-1000 ease-in-out"
          style={{ left: `${normalizedTarget}%` }}
        >
          <div className="absolute top-[-14px] left-1/2 -translate-x-1/2 whitespace-nowrap">
            <div className="bg-secondary text-secondary-foreground text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-tighter shadow-lg">
              Target
            </div>
            <div className="w-[1px] h-2 bg-secondary mx-auto" />
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center text-[10px] text-muted-foreground font-mono uppercase tracking-[0.2em]">
        <span>90.0%</span>
        <span>92.5%</span>
        <span>95.0%</span>
        <span>97.5%</span>
        <span>100.0%</span>
      </div>

      {/* Detail tooltip like indicators */}
      <div className="absolute bottom-[-32px] transition-all duration-1000 ease-in-out" style={{ left: `${normalizedAchieved}%`, transform: 'translateX(-50%)' }}>
         <div className="flex flex-col items-center">
            <div className="w-[1px] h-3 bg-primary/40" />
            <div className={cn(
              "px-2 py-1 rounded text-[10px] font-bold border shadow-xl",
              isPassing ? "bg-primary/20 border-primary text-primary" : "bg-destructive/20 border-destructive text-destructive"
            )}>
              {achieved.toFixed(2)}%
            </div>
         </div>
      </div>
    </div>
  );
}
