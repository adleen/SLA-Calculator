import SlaDashboard from '@/components/SlaDashboard';
import { Github, FileText, ExternalLink, Shield } from 'lucide-react';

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
        <div className="flex flex-col md:flex-row justify-between gap-8 pb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-primary font-headline font-bold text-xl">
              <Shield className="w-5 h-5" />
              SLA Calculator
            </div>
            <p className="text-muted-foreground text-sm max-w-xs">
              Precision availability modeling for modern site reliability engineers.
            </p>
          </div>
          
          <div className="flex gap-12">
            <div className="space-y-4">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-foreground/60">Documentation</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-primary transition-colors flex items-center gap-2">
                    <FileText className="w-3.5 h-3.5" /> 
                    SRE Guide
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-foreground/60">Connect</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-primary transition-colors flex items-center gap-2">
                    <Github className="w-3.5 h-3.5" /> 
                    Source
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="border-t border-border/20 py-8 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-muted-foreground font-mono uppercase tracking-widest">
          <p>© 2025 Infrastructure Analytics. Version 1.4.0-stable</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-foreground transition-colors">Privacy protocol</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms of service</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
