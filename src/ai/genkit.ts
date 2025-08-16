
'use server';
/**
 * @fileoverview This file configures and exports the Genkit AI instance.
 * It initializes the Google AI plugin and sets up any necessary configurations.
 * This centralized setup allows other parts of the application to import the
 * configured `ai` object without having to redefine it.
 */

import { genkit } from '@genkit-ai/core';
import { googleAI } from '@genkit-ai/googleai';
import 'dotenv/config';

export const ai = genkit({
  plugins: [
    googleAI({
      apiKey: process.env.GEMINI_API_KEY,
    }),
  ],
  devCommand: 'next dev --turbopack -p 9002',
});
