/**
 * @fileoverview This file initializes the Genkit AI singleton.
 *
 * It is important that this file is imported before any other file that uses
 * the `ai` export.
 */
import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/googleai';

genkit({
  plugins: [googleAI()],
  logLevel: 'debug',
  enableTracingAndMetrics: true,
});

export {ai} from 'genkit';
