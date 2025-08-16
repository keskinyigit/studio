
'use server';
/**
 * @fileOverview An AI flow for analyzing prompt content to generate a title and tags.
 *
 * - analyzePrompt - A function that handles the prompt analysis process.
 * - AnalyzePromptInput - The input type for the analyzePrompt function.
 * - AnalyzePromptOutput - The return type for the analyzePrompt function.
 */
import {ai} from '@/ai/genkit';
import { googleAI } from '@genkit-ai/googleai';
import {z} from 'zod';

const AnalyzePromptInputSchema = z.string().describe("The full text content of a prompt to be analyzed.");
export type AnalyzePromptInput = z.infer<typeof AnalyzePromptInputSchema>;

const AnalyzePromptOutputSchema = z.object({
  title: z.string().describe('A concise, descriptive title for the prompt, no more than 5-7 words.'),
  tags: z.array(z.string()).describe('An array of 3-5 relevant lowercase tags for the prompt.'),
});
export type AnalyzePromptOutput = z.infer<typeof AnalyzePromptOutputSchema>;

const prompt = ai.definePrompt({
  name: 'analyzePromptPrompt',
  model: googleAI.model('gemini-1.5-flash'),
  input: {schema: AnalyzePromptInputSchema},
  output: {schema: AnalyzePromptOutputSchema},
  prompt: `You are an expert in prompt engineering and organization. A user will provide the content of a prompt. Your task is to analyze it and generate a concise, descriptive title (no more than 5-7 words) and a list of 3-5 relevant, lowercase tags that would help categorize it.

For example, if the prompt is "Create a detailed 3D model of a futuristic motorcycle with glowing blue accents. The model should be in .obj format and include textures.", a good response would be:
Title: "3D Model of Futuristic Motorcycle"
Tags: ["3d model", "blender", "design", "sci-fi"]

Here is the prompt content you need to analyze:
{{{prompt}}}
`,
});

const analyzePromptFlow = ai.defineFlow(
  {
    name: 'analyzePromptFlow',
    inputSchema: AnalyzePromptInputSchema,
    outputSchema: AnalyzePromptOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);

export async function analyzePrompt(input: AnalyzePromptInput): Promise<AnalyzePromptOutput> {
  return analyzePromptFlow(input);
}
