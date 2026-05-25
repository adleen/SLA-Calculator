import SlaDashboard from '@/components/SlaDashboard';
import { Shield } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen gradient-bg py-8 px-4 md:py-12 md:px-8 flex flex-col">
      <div className="max-w-7xl mx-auto space-y-8 flex-1 w-full">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-4xl font-headline font-bold tracking-tight text-primary">
              SLA Calculator
            </h1>
            <p className="text-muted-foreground text-lg">
              Advanced availability metrics and reliability modeling.
            </p>
          </div>
          <div className="flex items-center gap-2 px-3 py-1 bg-primary/10 rounded-full border border-primary/20">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-medium text-primary uppercase tracking-wider">Engineering Excellence</span>
          </div>
        </header>

        <SlaDashboard />
      </div>

      <footer className="mt-20 pt-12 border-t border-border/40 max-w-7xl mx-auto w-full">
        <div className="border-t border-border/20 py-8 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-muted-foreground font-mono uppercase tracking-widest">
          <p>© 2026 SLA Calculator by adleen.</p>
        </div>
      </footer>
    </main>
  );
}
