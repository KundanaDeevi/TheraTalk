// src/ai/flows/ai-therapy-session.ts
'use server';
/**
 * @fileOverview An AI therapy session agent.
 *
 * - aiTherapySession - A function that handles the therapy session.
 * - AiTherapySessionInput - The input type for the aiTherapySession function.
 * - AiTherapySessionOutput - The return type for the aiTherapySession function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiTherapySessionInputSchema = z.object({
  voiceTranscript: z
    .string()
    .describe("The user's voice input transcribed to text."),
});
export type AiTherapySessionInput = z.infer<typeof AiTherapySessionInputSchema>;

const AiTherapySessionOutputSchema = z.object({
  therapyResponse: z.string().describe('The AI therapy response.'),
});
export type AiTherapySessionOutput = z.infer<typeof AiTherapySessionOutputSchema>;

export async function aiTherapySession(input: AiTherapySessionInput): Promise<AiTherapySessionOutput> {
  return aiTherapySessionFlow(input);
}

const analyzeSentiment = ai.defineTool({
  name: 'analyzeSentiment',
  description: 'Analyzes the sentiment of the user input and returns a sentiment score between -1 and 1.',
  inputSchema: z.object({
    text: z.string().describe('The text to analyze.'),
  }),
  outputSchema: z.number().describe('The sentiment score, ranging from -1 (negative) to 1 (positive).'),
}, async (input) => {
  // Placeholder implementation - replace with actual sentiment analysis logic
  // This is just a mock implementation for demonstration purposes.
  // In a real application, you would use a sentiment analysis API.
  console.log('Performing sentiment analysis on:', input.text);
  return 0; // Return a neutral sentiment score for now
});

const prompt = ai.definePrompt({
  name: 'aiTherapySessionPrompt',
  input: {schema: AiTherapySessionInputSchema},
  output: {schema: AiTherapySessionOutputSchema},
  tools: [analyzeSentiment],
  prompt: `You are an AI therapist providing support and stress relief.

  The user will speak to you, and you will respond in a supportive and helpful manner. Use the sentiment analysis tool to guide the conversation. 

  User input: {{{voiceTranscript}}}

  {% tool_code %}

  Based on the user input and sentiment analysis, respond in a way that provides comfort, encouragement, and strategies for managing stress.
  Keep your responses concise, and under 100 words.
  `,
});

const aiTherapySessionFlow = ai.defineFlow(
  {
    name: 'aiTherapySessionFlow',
    inputSchema: AiTherapySessionInputSchema,
    outputSchema: AiTherapySessionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
