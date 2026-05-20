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
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-12">
          <div className="col-span-1 md:col-span-2 space-y-4">
            <div className="flex items-center gap-2 text-primary font-headline font-bold text-2xl">
              <Shield className="w-6 h-6" />
              SLA Calculator
            </div>
            <p className="text-muted-foreground text-sm max-w-sm leading-relaxed">
              Precision availability modeling for modern site reliability engineers. 
              Designed to help teams visualize uptime targets and manage error budgets 
              with mathematical accuracy.
            </p>
          </div>
          
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-foreground/80">Resources</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-primary transition-colors flex items-center gap-2">
                  <FileText className="w-4 h-4" /> 
                  Reliability Guide
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors flex items-center gap-2">
                  <ExternalLink className="w-4 h-4" /> 
                  SRE Best Practices
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-foreground/80">Repository</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-primary transition-colors flex items-center gap-2">
                  <Github className="w-4 h-4" /> 
                  Source Code
                </a>
              </li>
            </ul>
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
