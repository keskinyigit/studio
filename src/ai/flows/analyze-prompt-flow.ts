
'use server';
/**
 * @fileOverview An AI flow for analyzing prompt content to generate a title and tags.
 *
 * - analyzePrompt - A function that handles the prompt analysis.
 * - AnalyzePromptInput - The input type for the analyzePrompt function.
 * - AnalyzePromptOutput - The return type for the analyzePrompt function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AnalyzePromptInputSchema = z.object({
  content: z.string().describe('The full text content of the prompt to be analyzed.'),
});
export type AnalyzePromptInput = z.infer<typeof AnalyzePromptInputSchema>;

const AnalyzePromptOutputSchema = z.object({
  title: z.string().describe('A concise, descriptive title for the prompt, no more than 8 words.'),
  tags: z.array(z.string()).describe('A list of 3-5 relevant lowercase tags for categorization.'),
});
export type AnalyzePromptOutput = z.infer<typeof AnalyzePromptOutputSchema>;


export async function analyzePrompt(input: AnalyzePromptInput): Promise<AnalyzePromptOutput> {
  return analyzePromptFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzePrompt',
  input: { schema: AnalyzePromptInputSchema },
  output: { schema: AnalyzePromptOutputSchema },
  model: 'googleai/gemini-1.5-flash',
  prompt: `You are an expert in prompt engineering and categorization.
  Analyze the following prompt content and generate a concise, descriptive title and a list of 3-5 relevant tags.
  The title should be no more than 8 words.
  The tags should be lowercase and help categorize the prompt (e.g., 'code generation', 'creative writing', 'marketing').
  
  Prompt Content:
  {{{content}}}
  `,
});

const analyzePromptFlow = ai.defineFlow(
  {
    name: 'analyzePromptFlow',
    inputSchema: AnalyzePromptInputSchema,
    outputSchema: AnalyzePromptOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
