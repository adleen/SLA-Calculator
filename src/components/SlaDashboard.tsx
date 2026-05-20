"use client"

import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Activity, Clock, AlertTriangle, CheckCircle2, RefreshCw } from 'lucide-react';
import { SlaVisualizer } from '@/components/SlaVisualizer';
import { cn } from '@/lib/utils';

type Period = 'daily' | 'weekly' | 'monthly' | 'quarterly' | 'yearly';

const PERIOD_MINUTES: Record<Period, number> = {
  daily: 1440,
  weekly: 10080,
  monthly: 43800, // Average month (30.4 days)
  quarterly: 131400, // Average quarter
  yearly: 525600, // Standard year (365 days)
};

export default function SlaDashboard() {
  const [targetSla, setTargetSla] = React.useState(99.9);
  const [period, setPeriod] = React.useState<Period>('monthly');
  const [downtimeHours, setDowntimeHours] = React.useState(0);
  const [downtimeMins, setDowntimeMins] = React.useState(0);
  const [downtimeSecs, setDowntimeSecs] = React.useState(0);

  const totalMinutes = PERIOD_MINUTES[period];
  const actualDowntimeTotalMins = (downtimeHours * 60) + downtimeMins + (downtimeSecs / 60);
  const achievedUptimeMinutes = Math.max(0, totalMinutes - actualDowntimeTotalMins);
  const achievedSla = (achievedUptimeMinutes / totalMinutes) * 100;
  
  const allowedDowntimeMins = (totalMinutes * (100 - targetSla)) / 100;
  const isPassing = achievedSla >= targetSla;

  const handleTargetSlaChange = (val: string) => {
    const num = parseFloat(val);
    if (!isNaN(num) && num >= 0 && num <= 100) {
      setTargetSla(num);
    }
  };

  const formatDuration = (totalMins: number) => {
    const days = Math.floor(totalMins / 1440);
    const hours = Math.floor((totalMins % 1440) / 60);
    const minutes = Math.floor(totalMins % 60);
    const seconds = Math.floor((totalMins * 60) % 60);

    const parts = [];
    if (days > 0) parts.push(`${days}d`);
    if (hours > 0) parts.push(`${hours}h`);
    if (minutes > 0) parts.push(`${minutes}m`);
    if (seconds > 0 || parts.length === 0) parts.push(`${seconds}s`);
    return parts.join(' ');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Left Column: Inputs */}
      <div className="lg:col-span-5 space-y-6">
        <Card className="border-primary/20 bg-card/50 backdrop-blur-sm overflow-hidden">
          <CardHeader className="border-b border-border/50 pb-4">
            <CardTitle className="font-headline flex items-center gap-2">
              <Activity className="w-5 h-5 text-primary" />
              SLA Parameters
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-8">
            <div className="space-y-4">
              <div className="flex justify-between items-center gap-4">
                <Label className="text-muted-foreground font-medium whitespace-nowrap">Target SLA %</Label>
                <div className="relative flex-1 max-w-[140px]">
                  <Input
                    type="number"
                    value={targetSla}
                    step="0.001"
                    onChange={(e) => handleTargetSlaChange(e.target.value)}
                    className="bg-muted/30 border-primary/10 focus:border-primary/50 text-right font-headline font-bold text-primary text-lg h-10 pr-8"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-primary font-bold">%</span>
                </div>
              </div>
              <Slider
                value={[targetSla]}
                min={90}
                max={100}
                step={0.001}
                onValueChange={([val]) => setTargetSla(val)}
                className="py-4"
              />
              <div className="flex justify-between text-[10px] text-muted-foreground font-mono uppercase tracking-widest">
                <span>90.000%</span>
                <span>95.000%</span>
                <span>100.000%</span>
              </div>
            </div>

            <div className="space-y-3">
              <Label className="text-muted-foreground font-medium">Calculation Period</Label>
              <Tabs value={period} onValueChange={(v) => setPeriod(v as Period)} className="w-full">
                <TabsList className="grid grid-cols-5 w-full h-11 bg-muted/30">
                  <TabsTrigger value="daily" className="text-[10px] uppercase tracking-tighter">Daily</TabsTrigger>
                  <TabsTrigger value="weekly" className="text-[10px] uppercase tracking-tighter">Weekly</TabsTrigger>
                  <TabsTrigger value="monthly" className="text-[10px] uppercase tracking-tighter">Monthly</TabsTrigger>
                  <TabsTrigger value="quarterly" className="text-[10px] uppercase tracking-tighter">Quarterly</TabsTrigger>
                  <TabsTrigger value="yearly" className="text-[10px] uppercase tracking-tighter">Yearly</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>

            <div className="space-y-4">
              <Label className="text-muted-foreground font-medium">Recorded Downtime</Label>
              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-2">
                  <span className="text-[10px] text-muted-foreground font-mono uppercase">Hours</span>
                  <Input
                    type="number"
                    value={downtimeHours}
                    onChange={(e) => setDowntimeHours(Number(e.target.value))}
                    className="bg-muted/30 border-primary/10 focus:border-primary/50 text-xl font-headline font-semibold h-12"
                    placeholder="0"
                  />
                </div>
                <div className="space-y-2">
                  <span className="text-[10px] text-muted-foreground font-mono uppercase">Minutes</span>
                  <Input
                    type="number"
                    value={downtimeMins}
                    onChange={(e) => setDowntimeMins(Number(e.target.value))}
                    className="bg-muted/30 border-primary/10 focus:border-primary/50 text-xl font-headline font-semibold h-12"
                    placeholder="0"
                  />
                </div>
                <div className="space-y-2">
                  <span className="text-[10px] text-muted-foreground font-mono uppercase">Seconds</span>
                  <Input
                    type="number"
                    value={downtimeSecs}
                    onChange={(e) => setDowntimeSecs(Number(e.target.value))}
                    className="bg-muted/30 border-primary/10 focus:border-primary/50 text-xl font-headline font-semibold h-12"
                    placeholder="0"
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Right Column: Visualizer & Metrics */}
      <div className="lg:col-span-7 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className={cn(
            "border-2 transition-all duration-500",
            isPassing ? "border-emerald-500/20 bg-emerald-500/5" : "border-destructive/20 bg-destructive/5"
          )}>
            <CardHeader className="pb-2">
              <div className="flex justify-between items-start">
                <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-widest">Achieved SLA</CardTitle>
                {isPassing ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-destructive" />
                )}
              </div>
            </CardHeader>
            <CardContent>
              <div className={cn(
                "text-5xl font-headline font-bold mb-2 tabular-nums",
                isPassing ? "text-emerald-500" : "text-destructive"
              )}>
                {achievedSla.toFixed(2)}%
              </div>
              <Badge variant={isPassing ? "secondary" : "destructive"} className="uppercase font-bold tracking-widest text-[10px] h-6 px-3">
                {isPassing ? "Compliance Passed" : "Compliance Failed"}
              </Badge>
            </CardContent>
          </Card>

          <Card className="border-primary/20 bg-card/50">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-widest">Downtime Budget</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-headline font-bold text-accent mb-2 tabular-nums">
                {formatDuration(allowedDowntimeMins)}
              </div>
              <div className="text-xs text-muted-foreground flex items-center gap-1">
                <Clock className="w-3 h-3" />
                Allowed for {period} period
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="border-primary/20 bg-card/50 overflow-hidden">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <RefreshCw className="w-5 h-5 text-secondary" />
              Compliance Visualizer
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-12 py-10">
            <SlaVisualizer 
              achieved={achievedSla}
              target={targetSla}
              isPassing={isPassing}
            />
            
            <div className="grid grid-cols-2 gap-8 border-t border-border/50 pt-8">
              <div className="space-y-1">
                <span className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest">Budget Remaining</span>
                <div className={cn(
                  "text-2xl font-headline font-bold tabular-nums",
                  isPassing ? "text-foreground" : "text-destructive"
                )}>
                  {isPassing ? formatDuration(allowedDowntimeMins - actualDowntimeTotalMins) : `-${formatDuration(actualDowntimeTotalMins - allowedDowntimeMins)}`}
                </div>
              </div>
              <div className="space-y-1 text-right">
                <span className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest">Achieved Uptime</span>
                <div className="text-2xl font-headline font-bold text-foreground tabular-nums">
                  {formatDuration(achievedUptimeMinutes)}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
