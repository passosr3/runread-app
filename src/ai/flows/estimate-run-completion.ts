'use server';

/**
 * @fileOverview A flow to estimate the time or distance required to complete an audiobook based on user's running pace.
 *
 * - estimateRunCompletion - A function that handles the estimation process.
 * - EstimateRunCompletionInput - The input type for the estimateRunCompletion function.
 * - EstimateRunCompletionOutput - The return type for the estimateRunCompletion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EstimateRunCompletionInputSchema = z.object({
  audiobookDurationMinutes: z
    .number()
    .describe('The duration of the audiobook in minutes.'),
  runningPaceMinutesPerKilometer: z
    .number()
    .describe("The user's running pace in minutes per kilometer."),
  preferredOutputType: z
    .enum(['time', 'distance'])
    .describe(
      'The preferred output type: either time (in minutes) or distance (in kilometers).'
    ),
});
export type EstimateRunCompletionInput = z.infer<
  typeof EstimateRunCompletionInputSchema
>;

const EstimateRunCompletionOutputSchema = z.object({
  estimatedValue: z.number().describe(
    'The estimated time in minutes or distance in kilometers to complete the audiobook, depending on the preferredOutputType.'
  ),
  outputType: z.enum(['time', 'distance']).describe(
    'The actual output type: either time (in minutes) or distance (in kilometers).' // In case the model decides to output the other type.
  ),
  reasoning: z
    .string()
    .optional()
    .describe('The reasoning behind the estimation.'),
});
export type EstimateRunCompletionOutput = z.infer<
  typeof EstimateRunCompletionOutputSchema
>;

export async function estimateRunCompletion(
  input: EstimateRunCompletionInput
): Promise<EstimateRunCompletionOutput> {
  return estimateRunCompletionFlow(input);
}

const estimateRunCompletionPrompt = ai.definePrompt({
  name: 'estimateRunCompletionPrompt',
  input: {schema: EstimateRunCompletionInputSchema},
  output: {schema: EstimateRunCompletionOutputSchema},
  prompt: `You are a running coach and audiobook expert. A user wants to know how long it will take them to finish an audiobook while running.

Given the following information, calculate the estimated time or distance to complete the audiobook:

Audiobook Duration: {{audiobookDurationMinutes}} minutes
Running Pace: {{runningPaceMinutesPerKilometer}} minutes per kilometer
Preferred Output Type: {{preferredOutputType}}

Consider these things. The user wants you to determine the 'estimatedValue'. The value should be a floating point number.

If the preferred output type is time, output time in minutes. If the preferred output type is distance, output distance in kilometers.

Include a short explanation of your reasoning in the reasoning field.
`,
});

const estimateRunCompletionFlow = ai.defineFlow(
  {
    name: 'estimateRunCompletionFlow',
    inputSchema: EstimateRunCompletionInputSchema,
    outputSchema: EstimateRunCompletionOutputSchema,
  },
  async input => {
    const {output} = await estimateRunCompletionPrompt(input);
    return output!;
  }
);
