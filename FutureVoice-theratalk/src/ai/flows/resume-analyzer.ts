// The use server directive must be present in any server file.
'use server';

/**
 * @fileOverview Analyzes a resume and provides personalized career suggestions.
 *
 * - analyzeResume - A function that analyzes the resume and returns career suggestions.
 * - AnalyzeResumeInput - The input type for the analyzeResume function.
 * - AnalyzeResumeOutput - The return type for the analyzeResume function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeResumeInputSchema = z.object({
  resumeDataUri: z
    .string()
    .describe(
      "The resume as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type AnalyzeResumeInput = z.infer<typeof AnalyzeResumeInputSchema>;

const AnalyzeResumeOutputSchema = z.object({
  careerSuggestions: z
    .array(z.string())
    .describe('A list of personalized career suggestions.'),
  skillsAnalysis: z
    .string()
    .describe('An analysis of the skills and experience presented in the resume.'),
  resumeScore: z
    .number()
    .describe('A score representing how well written the resume is.'),
});
export type AnalyzeResumeOutput = z.infer<typeof AnalyzeResumeOutputSchema>;

export async function analyzeResume(input: AnalyzeResumeInput): Promise<AnalyzeResumeOutput> {
  return analyzeResumeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeResumePrompt',
  input: {schema: AnalyzeResumeInputSchema},
  output: {schema: AnalyzeResumeOutputSchema},
  prompt: `You are a career counselor who specializes in helping students identify potential career paths based on their skills and experience.

You will analyze the resume provided and provide personalized career suggestions that align with the student's skills and experience. You will also provide an analysis of the skills and experience presented in the resume, and give the resume a score representing how well written the resume is.

Resume:
{{media url=resumeDataUri}}`,
});

const analyzeResumeFlow = ai.defineFlow(
  {
    name: 'analyzeResumeFlow',
    inputSchema: AnalyzeResumeInputSchema,
    outputSchema: AnalyzeResumeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
