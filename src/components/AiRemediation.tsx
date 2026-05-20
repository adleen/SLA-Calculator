"use client"

import * as React from 'react';
import { suggestSlaRemediation, type SlaRemediationSuggestionOutput, type SlaRemediationSuggestionInput } from '@/ai/flows/sla-remediation-suggestion-flow';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Sparkles, Loader2, Server, Globe, Database, ShieldCheck, Zap } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

interface AiRemediationProps {
  input: SlaRemediationSuggestionInput;
}

const ICONS = [Server, Globe, Database, ShieldCheck, Zap];

export function AiRemediation({ input }: AiRemediationProps) {
  const [loading, setLoading] = React.useState(false);
  const [suggestions, setSuggestions] = React.useState<SlaRemediationSuggestionOutput | null>(null);

  const handleSuggest = async () => {
    setLoading(true);
    try {
      const result = await suggestSlaRemediation(input);
      setSuggestions(result);
    } catch (error) {
      console.error('Failed to get suggestions', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="border-primary/30 bg-primary/5 relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 p-4 opacity-5">
        <Sparkles className="w-24 h-24 text-primary" />
      </div>

      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2 text-primary">
          <Sparkles className="w-5 h-5" />
          AI Remediation Guide
        </CardTitle>
        <CardDescription>
          Generate technical infrastructure improvements to meet your {input.targetSLA}% target.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {!suggestions ? (
          <Button 
            onClick={handleSuggest} 
            disabled={loading}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold uppercase tracking-widest h-12"
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Architecting Solution...
              </>
            ) : (
              'Analyze & Remediate'
            )}
          </Button>
        ) : (
          <div className="space-y-4">
            <Accordion type="single" collapsible className="w-full space-y-2">
              {suggestions.suggestions.map((suggestion, idx) => {
                const Icon = ICONS[idx % ICONS.length];
                return (
                  <AccordionItem key={idx} value={`item-${idx}`} className="border border-primary/20 bg-card rounded-lg px-2">
                    <AccordionTrigger className="hover:no-underline py-4">
                      <div className="flex items-center gap-3 text-left">
                        <div className="p-2 bg-primary/10 rounded-md">
                          <Icon className="w-4 h-4 text-primary" />
                        </div>
                        <span className="font-headline font-semibold text-sm">{suggestion.title}</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground text-sm leading-relaxed pb-4 px-4 border-t border-border/50 pt-4">
                      {suggestion.description}
                    </AccordionContent>
                  </AccordionItem>
                );
              })}
            </Accordion>
            
            <Button 
              variant="outline" 
              onClick={() => setSuggestions(null)}
              className="w-full border-primary/20 text-primary hover:bg-primary/10"
            >
              Recalculate Suggestions
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}