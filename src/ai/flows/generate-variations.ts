// src/ai/flows/generate-variations.ts
'use server';
/**
 * @fileOverview A flow for generating creative variations of a given prompt.
 *
 * - generateVariations - A function that accepts a prompt and returns several variations.
 * - GenerateVariationsInput - The input type for the generateVariations function.
 * - GenerateVariationsOutput - The return type for the generateVariations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateVariationsInputSchema = z.object({
  promptText: z.string().describe('The prompt text to generate variations for.'),
  outputAsJson: z.boolean().optional().describe('If true, the output will be a JSON string.'),
});
export type GenerateVariationsInput = z.infer<typeof GenerateVariationsInputSchema>;

const VariationSchema = z.object({
    title: z.string().describe("A short, descriptive title for the prompt variation."),
    content: z.string().describe("The full text of the prompt variation."),
});

const GenerateVariationsOutputSchema = z.object({
    variations: z.array(VariationSchema).describe('An array of 3 creative and distinct variations of the original prompt.'),
});
export type GenerateVariationsOutput = z.infer<typeof GenerateVariationsOutputSchema>;


export async function generateVariations(input: GenerateVariationsInput): Promise<GenerateVariationsOutput> {
  return generateVariationsFlow(input);
}

const variationsPrompt = ai.definePrompt({
  name: 'generateVariationsPrompt',
  input: {schema: GenerateVariationsInputSchema},
  output: {schema: GenerateVariationsOutputSchema},
  prompt: `You are a prompt engineering assistant. Your task is to generate 3 creative and distinct variations of the user's prompt. Each variation should explore a different angle, style, or focus.

Original Prompt: {{{promptText}}}

{{#if outputAsJson}}
Please provide the output as a JSON object containing a 'variations' array, where each object in the array has a 'title' and 'content' key.
{{/if}}
`,
});

const generateVariationsFlow = ai.defineFlow(
  {
    name: 'generateVariationsFlow',
    inputSchema: GenerateVariationsInputSchema,
    outputSchema: GenerateVariationsOutputSchema,
  },
  async input => {
    const {output} = await variationsPrompt(input);
    return output!;
  }
);
