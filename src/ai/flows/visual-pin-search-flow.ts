'use server';
/**
 * @fileOverview A Genkit flow for visual pin search.
 *
 * - visualPinSearch - A function that handles the visual pin search process.
 * - VisualPinSearchInput - The input type for the visualPinSearch function.
 * - VisualPinSearchOutput - The return type for the visualPinSearch function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const VisualPinSearchInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a pin, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type VisualPinSearchInput = z.infer<typeof VisualPinSearchInputSchema>;

const SuggestedPinSchema = z.object({
  description: z.string().describe('A detailed description of a visually similar pin.'),
});

const VisualPinSearchOutputSchema = z.object({
  suggestions: z.array(SuggestedPinSchema).describe('A list of suggested pins that are visually similar to the input image.'),
});
export type VisualPinSearchOutput = z.infer<typeof VisualPinSearchOutputSchema>;

export async function visualPinSearch(input: VisualPinSearchInput): Promise<VisualPinSearchOutput> {
  return visualPinSearchFlow(input);
}

const prompt = ai.definePrompt({
  name: 'visualPinSearchPrompt',
  input: { schema: VisualPinSearchInputSchema },
  output: { schema: VisualPinSearchOutputSchema },
  prompt: `You are an AI assistant specialized in identifying visual themes and suggesting similar content.
Analyze the provided image and identify its key visual elements, style, and subject matter.
Based on your analysis, generate a list of at least 3, but no more than 5, unique and detailed descriptions for other pins or images that are visually similar or conceptually related to the input image.
Focus on suggesting pins that would appeal to someone interested in the content of the input image, as if you were curating a Pinterest board.

Input Image: {{media url=photoDataUri}}`,
  config: {
    model: 'googleai/gemini-2.5-flash',
    safetySettings: [
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_NONE',
      },
    ],
  },
});

const visualPinSearchFlow = ai.defineFlow(
  {
    name: 'visualPinSearchFlow',
    inputSchema: VisualPinSearchInputSchema,
    outputSchema: VisualPinSearchOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error('No output received from the visual pin search prompt.');
    }
    return output;
  }
);
