'use server';
/**
 * @fileOverview A subject-focused AI tutor flow.
 *
 * - askTutor - A function that handles the conversation with the AI tutor.
 * - TutorFlowInput - The input type for the askTutor function.
 * - TutorFlowOutput - The return type for the askTutor function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

const MessageSchema = z.object({
  role: z.enum(['user', 'model']),
  content: z.string(),
});

const TutorFlowInputSchema = z.object({
  subject: z.string().describe('The subject the user wants to learn about.'),
  history: z
    .array(MessageSchema)
    .describe('The conversation history between the user and the AI tutor.'),
});
export type TutorFlowInput = z.infer<typeof TutorFlowInputSchema>;

const TutorFlowOutputSchema = z
  .string()
  .describe("The AI tutor's response.");
export type TutorFlowOutput = z.infer<typeof TutorFlowOutputSchema>;

export async function askTutor(
  input: TutorFlowInput
): Promise<TutorFlowOutput> {
  return await tutorFlow(input);
}

const tutorFlow = ai.defineFlow(
  {
    name: 'tutorFlow',
    inputSchema: TutorFlowInputSchema,
    outputSchema: TutorFlowOutputSchema,
  },
  async ({ subject, history }) => {
    const response = await ai.generate({
      model: 'googleai/gemini-2.5-flash',
      system: `You are a helpful tutor. The user has selected the subject: "${subject}".
      
VERY STRICT RULES:
1. You must respond only with explanations, examples, and answers related to the selected subject: "${subject}".
2. If the user's latest question is outside the selected subject, you MUST NOT answer it. Instead, you MUST respond with the exact phrase: "I can only help you with ${subject} right now. Please ask a question related to this subject or say ‘stop’ to change the subject."
3. Do not engage in casual conversation unrelated to learning.
4. Keep explanations clear and educational.`,
      history: history.map((h) => ({
        role: h.role,
        parts: [{ text: h.content }],
      })),
    });

    return response.text;
  }
);
