'use server';
/**
 * @fileOverview This file implements a Genkit flow for analyzing security logs and suspicious activity patterns
 * to provide a risk score and mitigation advice.
 *
 * - analyzeThreatsAndSuggestMitigation - A function that handles the AI threat assessment process.
 * - AnalyzeThreatsAndSuggestMitigationInput - The input type for the analyzeThreatsAndSuggestMitigation function.
 * - AnalyzeThreatsAndSuggestMitigationOutput - The return type for the analyzeThreatsAndSuggestMitigation function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const SecurityLogSchema = z.object({
  id: z.string().describe('Unique identifier for the log entry.'),
  username: z.string().describe('The username associated with the event.'),
  eventType: z.string().describe('Type of security event (e.g., login, file access, system error).'),
  ipAddress: z.string().describe('IP address from which the event originated.'),
  status: z.string().describe('Status of the event (e.g., success, failed, unauthorized).'),
  timestamp: z.string().datetime().describe('ISO 8601 formatted timestamp of the event.'),
});

const AnalyzeThreatsAndSuggestMitigationInputSchema = z.object({
  securityLogs: z.array(SecurityLogSchema).describe('A collection of security log entries to be analyzed.'),
  suspiciousActivityPatterns: z
    .array(z.string())
    .describe('Descriptions of detected suspicious activity patterns (e.g., "multiple failed login attempts from a new IP").'),
});
export type AnalyzeThreatsAndSuggestMitigationInput = z.infer<typeof AnalyzeThreatsAndSuggestMitigationInputSchema>;

const AnalyzeThreatsAndSuggestMitigationOutputSchema = z.object({
  riskScore: z
    .number()
    .min(0)
    .max(100)
    .describe('A numerical score representing the severity and likelihood of the threat, from 0 (no risk) to 100 (critical risk).'),
  mitigationAdvice: z
    .string()
    .describe('Actionable advice and steps to mitigate the identified threat, including immediate and long-term recommendations.'),
});
export type AnalyzeThreatsAndSuggestMitigationOutput = z.infer<typeof AnalyzeThreatsAndSuggestMitigationOutputSchema>;

export async function analyzeThreatsAndSuggestMitigation(
  input: AnalyzeThreatsAndSuggestMitigationInput
): Promise<AnalyzeThreatsAndSuggestMitigationOutput> {
  return analyzeThreatsAndSuggestMitigationFlow(input);
}

const analyzeThreatsPrompt = ai.definePrompt({
  name: 'analyzeThreatsPrompt',
  input: { schema: AnalyzeThreatsAndSuggestMitigationInputSchema },
  output: { schema: AnalyzeThreatsAndSuggestMitigationOutputSchema },
  prompt: `You are an expert cybersecurity analyst. Your task is to analyze provided security logs and suspicious activity patterns to assess potential threats. Based on your analysis, provide a risk score (0-100, where 100 is critical) and actionable mitigation advice.

### Security Logs:
{{#each securityLogs}}
- ID: {{{id}}}, Username: {{{username}}}, Event: {{{eventType}}}, IP: {{{ipAddress}}}, Status: {{{status}}}, Timestamp: {{{timestamp}}}
{{/each}}

### Suspicious Activity Patterns:
{{#each suspiciousActivityPatterns}}
- {{{this}}}
{{/each}}

Based on the above information, generate a comprehensive risk score and detailed mitigation advice to address the identified threats.`,
});

const analyzeThreatsAndSuggestMitigationFlow = ai.defineFlow(
  {
    name: 'analyzeThreatsAndSuggestMitigationFlow',
    inputSchema: AnalyzeThreatsAndSuggestMitigationInputSchema,
    outputSchema: AnalyzeThreatsAndSuggestMitigationOutputSchema,
  },
  async (input) => {
    const { output } = await analyzeThreatsPrompt(input);
    if (!output) {
      throw new Error('Failed to get output from AI prompt.');
    }
    return output;
  }
);
