'use server';

/**
 * @fileOverview Provides AI-assisted tagging and categorization for prompts.
 *
 * - aiTagging - A function that suggests relevant tags and categories for a given prompt.
 * - AiTaggingInput - The input type for the aiTagging function.
 * - AiTaggingOutput - The return type for the aiTagging function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiTaggingInputSchema = z.object({
  promptText: z
    .string()
    .describe('The text content of the prompt to be tagged and categorized.'),
});
export type AiTaggingInput = z.infer<typeof AiTaggingInputSchema>;

const AiTaggingOutputSchema = z.object({
  suggestedTags: z
    .array(z.string())
    .describe('An array of suggested tags for the prompt.'),
  suggestedCategories: z
    .array(z.string())
    .describe('An array of suggested categories for the prompt.'),
});
export type AiTaggingOutput = z.infer<typeof AiTaggingOutputSchema>;

export async function aiTagging(input: AiTaggingInput): Promise<AiTaggingOutput> {
  return aiTaggingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiTaggingPrompt',
  input: {schema: AiTaggingInputSchema},
  output: {schema: AiTaggingOutputSchema},
  prompt: `You are an AI assistant designed to suggest relevant tags and categories for user-provided prompts.

  Analyze the following prompt text and provide arrays of tags and categories that would be helpful for organization and classification.

  Prompt Text: {{{promptText}}}

  Consider common use cases, project types, content styles, and any other relevant aspects of the prompt when generating tags and categories.

  Please return arrays of suggested tags and suggested categories.
  `,
});

const aiTaggingFlow = ai.defineFlow(
  {
    name: 'aiTaggingFlow',
    inputSchema: AiTaggingInputSchema,
    outputSchema: AiTaggingOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
