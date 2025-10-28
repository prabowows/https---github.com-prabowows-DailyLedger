'use server';

/**
 * @fileOverview AI-powered transaction correction suggestions based on historical data.
 *
 * - suggestTransactionCorrections - A function that suggests corrections for transaction descriptions.
 * - SuggestTransactionCorrectionsInput - The input type for the suggestTransactionCorrections function.
 * - SuggestTransactionCorrectionsOutput - The return type for the suggestTransactionCorrections function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestTransactionCorrectionsInputSchema = z.object({
  transactionDescription: z.string().describe('The user-provided transaction description.'),
  historicalTransactions: z
    .array(
      z.object({
        date: z.string().describe('The date of the transaction.'),
        amount: z.number().describe('The amount of the transaction.'),
        description: z.string().describe('The description of the transaction.'),
        category: z.string().describe('The category of the transaction.'),
      })
    )
    .describe('An array of historical transaction objects for the user.'),
});

export type SuggestTransactionCorrectionsInput = z.infer<
  typeof SuggestTransactionCorrectionsInputSchema
>;

const SuggestTransactionCorrectionsOutputSchema = z.object({
  suggestedCorrection: z
    .string()
    .describe('The AI-suggested correction or improvement for the transaction description.'),
  confidenceScore: z
    .number()
    .describe(
      'A score between 0 and 1 indicating the confidence level of the suggested correction.'
    ),
  reasoning: z.string().describe('The AI reasoning behind the suggested correction.'),
});

export type SuggestTransactionCorrectionsOutput = z.infer<
  typeof SuggestTransactionCorrectionsOutputSchema
>;

export async function suggestTransactionCorrections(
  input: SuggestTransactionCorrectionsInput
): Promise<SuggestTransactionCorrectionsOutput> {
  return suggestTransactionCorrectionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestTransactionCorrectionsPrompt',
  input: {schema: SuggestTransactionCorrectionsInputSchema},
  output: {schema: SuggestTransactionCorrectionsOutputSchema},
  prompt: `You are an AI assistant designed to help users improve their transaction descriptions for better financial tracking.

  Given the user's current transaction description and their historical transaction data, suggest a correction or improvement to the description.
  Also, provide a confidence score (0-1) for your suggestion and reasoning behind it.

  Current Transaction Description: {{{transactionDescription}}}

  Historical Transactions:
  {{#each historicalTransactions}}
  - Date: {{{date}}}, Amount: {{{amount}}}, Description: {{{description}}}, Category: {{{category}}}
  {{/each}}

  Consider the historical transactions to identify patterns, common categories, and potential misclassifications.
  Suggest a correction that would make the description more accurate and easier to categorize in the future.

  Ensure your response is structured according to the SuggestTransactionCorrectionsOutputSchema description.
  Be concise and provide only the suggested correction, confidence score, and reasoning.
  Do not include any introductory or concluding remarks.
  `,
});

const suggestTransactionCorrectionsFlow = ai.defineFlow(
  {
    name: 'suggestTransactionCorrectionsFlow',
    inputSchema: SuggestTransactionCorrectionsInputSchema,
    outputSchema: SuggestTransactionCorrectionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
