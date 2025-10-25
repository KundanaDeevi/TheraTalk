
// src/ai/flows/voice-assistant-flow.ts
'use server';
/**
 * @fileOverview A general-purpose voice assistant AI agent.
 *
 * - voiceAssistantProcess - A function that handles the voice assistant interaction.
 * - VoiceAssistantInput - The input type for the voiceAssistantProcess function.
 * - VoiceAssistantOutput - The return type for the voiceAssistantProcess function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const VoiceAssistantInputSchema = z.object({
  voiceTranscript: z
    .string()
    .describe("The user's voice input transcribed to text."),
});
export type VoiceAssistantInput = z.infer<typeof VoiceAssistantInputSchema>;

const VoiceAssistantOutputSchema = z.object({
  assistantResponse: z.string().describe('The AI voice assistant response.'),
});
export type VoiceAssistantOutput = z.infer<typeof VoiceAssistantOutputSchema>;

export async function voiceAssistantProcess(input: VoiceAssistantInput): Promise<VoiceAssistantOutput> {
  return voiceAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'voiceAssistantPrompt',
  input: {schema: VoiceAssistantInputSchema},
  output: {schema: VoiceAssistantOutputSchema},
  prompt: `You are a helpful and friendly voice assistant. Respond to the user's query or statement in a natural, conversational manner.
Keep your responses concise and clear, ideally under 50 words, as this is a voice-only interaction.
Do not use markdown or any special formatting in your response.
User: {{{voiceTranscript}}}
  `,
});

const voiceAssistantFlow = ai.defineFlow(
  {
    name: 'voiceAssistantFlow',
    inputSchema: VoiceAssistantInputSchema,
    outputSchema: VoiceAssistantOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
