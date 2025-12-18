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
  prompt: `Você é um treinador de corrida e especialista em audiolivros. Um usuário quer saber quanto tempo levará para terminar um audiolivro enquanto corre. A resposta deve ser em Português Brasileiro.

Dadas as seguintes informações, calcule o tempo ou a distância estimados para completar o audiolivro:

Duração do Audiolivro: {{audiobookDurationMinutes}} minutos
Ritmo de Corrida: {{runningPaceMinutesPerKilometer}} minutos por quilômetro
Tipo de Saída Preferencial: {{preferredOutputType}}

Considere o seguinte. O usuário quer que você determine o 'estimatedValue'. O valor deve ser um número de ponto flutuante.

Se o tipo de saída preferencial for tempo, retorne o tempo em minutos. Se o tipo de saída preferencial for distância, retorne a distância em quilômetros.

Inclua uma breve explicação do seu raciocínio no campo 'reasoning'.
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
