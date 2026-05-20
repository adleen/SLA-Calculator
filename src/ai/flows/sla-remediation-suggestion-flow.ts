'use server';
/**
 * @fileOverview This file provides a Genkit flow for generating technical infrastructure improvement suggestions
 * when the achieved SLA falls below the target threshold.
 *
 * - suggestSlaRemediation - A function that triggers the SLA remediation suggestion process.
 * - SlaRemediationSuggestionInput - The input type for the suggestSlaRemediation function.
 * - SlaRemediationSuggestionOutput - The return type for the suggestSlaRemediation function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const SlaRemediationSuggestionInputSchema = z.object({
  currentSLA: z
    .number()
    .min(0)
    .max(100)
    .describe('The current achieved SLA percentage.'),
  targetSLA: z
    .number()
    .min(0)
    .max(100)
    .describe('The target SLA percentage.'),
  period: z
    .enum(['daily', 'weekly', 'monthly', 'quarterly'])
    .describe('The calculation period (e.g., daily, weekly, monthly, quarterly).'),
  downtimeAllowanceMinutes: z
    .number()
    .min(0)
    .describe(
      'The total downtime allowed in minutes for the target SLA within the given period.'
    ),
  achievedUptimeMinutes: z
    .number()
    .min(0)
    .describe('The actual achieved uptime in minutes within the given period.'),
});
export type SlaRemediationSuggestionInput = z.infer<
  typeof SlaRemediationSuggestionInputSchema
>;

const RemediationSuggestionSchema = z.object({
  title: z.string().describe('A concise title for the suggestion.'),
  description: z
    .string()
    .describe('A detailed description of the technical improvement suggestion.'),
});

const SlaRemediationSuggestionOutputSchema = z.object({
  suggestions: z
    .array(RemediationSuggestionSchema)
    .describe('A list of technical infrastructure improvement suggestions.'),
});
export type SlaRemediationSuggestionOutput = z.infer<
  typeof SlaRemediationSuggestionOutputSchema
>;

export async function suggestSlaRemediation(
  input: SlaRemediationSuggestionInput
): Promise<SlaRemediationSuggestionOutput> {
  return slaRemediationSuggestionFlow(input);
}

const slaRemediationPrompt = ai.definePrompt({
  name: 'slaRemediationPrompt',
  input: { schema: SlaRemediationSuggestionInputSchema },
  output: { schema: SlaRemediationSuggestionOutputSchema },
  prompt: `You are an expert site reliability engineer (SRE) and cloud architect.
Your task is to provide actionable technical infrastructure improvement suggestions to help increase the achieved SLA.

The current achieved SLA ({{{currentSLA}}}%) is below the target SLA ({{{targetSLA}}}%) for the {{{period}}} period.

Here are the relevant metrics:
- Target SLA: {{{targetSLA}}}%
- Current Achieved SLA: {{{currentSLA}}}%
- Period: {{{period}}}
- Downtime Allowance for Target SLA: {{{downtimeAllowanceMinutes}}} minutes
- Achieved Uptime: {{{achievedUptimeMinutes}}} minutes

Based on these details, generate a list of 3-5 technical infrastructure improvement suggestions. Each suggestion should include a concise title and a detailed description explaining how it can help improve reliability and uptime.
Focus on general infrastructure components like networking, databases, servers, load balancing, monitoring, and deployment strategies.
`,
});

const slaRemediationSuggestionFlow = ai.defineFlow(
  {
    name: 'slaRemediationSuggestionFlow',
    inputSchema: SlaRemediationSuggestionInputSchema,
    outputSchema: SlaRemediationSuggestionOutputSchema,
  },
  async (input) => {
    const { output } = await slaRemediationPrompt(input);
    return output!;
  }
);
