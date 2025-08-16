
'use server';
/**
 * @fileOverview An AI flow for splitting a block of text into distinct prompts.
 *
 * - splitPrompts - A function that handles the prompt splitting process.
 * - SplitPromptsInput - The input type for the splitPrompts function.
 * - SplitPromptsOutput - The return type for the splitPrompts function.
 */
import {ai} from '@/ai/genkit';
import { googleAI } from '@genkit-ai/googleai';
import {z} from 'zod';

const SplitPromptsInputSchema = z.string().describe("A block of text containing one or more prompts that need to be separated.");
export type SplitPromptsInput = z.infer<typeof SplitPromptsInputSchema>;

const SplitPromptsOutputSchema = z.object({
  prompts: z.array(z.string()).describe('An array of individual prompt strings.'),
});
export type SplitPromptsOutput = z.infer<typeof SplitPromptsOutputSchema>;

const prompt = ai.definePrompt({
  name: 'splitPromptsPrompt',
  model: googleAI.model('gemini-1.5-flash'),
  input: {schema: SplitPromptsInputSchema},
  output: {schema: SplitPromptsOutputSchema},
  prompt: `You are an expert at parsing and separating text. A user will provide a block of text that contains one or more distinct "prompts". Your task is to intelligently split this text into an array of individual prompt strings.

Prompts may be separated by newlines, special characters (like --- or ***), or just by context. Identify the distinct prompts and return them as a list of strings.

Here is the text you need to split:
{{{prompt}}}
`,
});

const splitPromptsFlow = ai.defineFlow(
  {
    name: 'splitPromptsFlow',
    inputSchema: SplitPromptsInputSchema,
    outputSchema: SplitPromptsOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);

export async function splitPrompts(input: SplitPromptsInput): Promise<SplitPromptsOutput> {
  return splitPromptsFlow(input);
}
