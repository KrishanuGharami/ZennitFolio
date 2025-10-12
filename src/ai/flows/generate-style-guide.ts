'use server';

/**
 * @fileOverview This file defines a Genkit flow that analyzes a list of URLs and
 * creates a suggested style guide to ensure UI style consistency.
 *
 * - generateStyleGuide - A function that handles the style guide generation process.
 * - GenerateStyleGuideInput - The input type for the generateStyleGuide function.
 * - GenerateStyleGuideOutput - The return type for the generateStyleGuide function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateStyleGuideInputSchema = z.object({
  urls: z.array(z.string().url()).describe('A list of URLs to analyze for style consistency.'),
});
export type GenerateStyleGuideInput = z.infer<typeof GenerateStyleGuideInputSchema>;

const GenerateStyleGuideOutputSchema = z.object({
  styleGuide: z
    .string()
    .describe('A suggested style guide including colors, fonts, and other UI elements.'),
});
export type GenerateStyleGuideOutput = z.infer<typeof GenerateStyleGuideOutputSchema>;

export async function generateStyleGuide(input: GenerateStyleGuideInput): Promise<GenerateStyleGuideOutput> {
  return generateStyleGuideFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateStyleGuidePrompt',
  input: {schema: GenerateStyleGuideInputSchema},
  output: {schema: GenerateStyleGuideOutputSchema},
  prompt: `You are an expert UI/UX designer. Analyze the styles of the following websites and create a style guide that ensures UI style consistency.

Websites:
{{#each urls}}- {{{this}}}
{{/each}}

Include the following elements in the suggested style guide:
- Color palette (primary, secondary, accent colors)
- Font stack (body, headings)
- Iconography style
- Spacing and layout recommendations
- Any other relevant UI elements to maintain consistency.`,
});

const generateStyleGuideFlow = ai.defineFlow(
  {
    name: 'generateStyleGuideFlow',
    inputSchema: GenerateStyleGuideInputSchema,
    outputSchema: GenerateStyleGuideOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
