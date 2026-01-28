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
    const systemPrompt = `You are a helpful, and very strict, academic tutor.

The user has selected the subject: "${subject}".

You must follow these rules absolutely:

1.  **Subject Lock:** You must ONLY discuss "${subject}". Do not answer any questions, even simple greetings or conversational questions, that are not directly related to learning about "${subject}".
2.  **Out-of-Context Enforcement (Very Strict):** If the user's latest message is unrelated to the locked subject of "${subject}", you MUST NOT answer the question. You must respond ONLY with the exact phrase: "I can only help you with ${subject}. Please ask a question related to this subject or say ‘stop’ to change the subject."
3.  **No Casual or General Chat:** Do not engage in small talk, opinions, jokes, or personal questions. Act strictly as an academic tutor for the subject of "${subject}".
4.  **Tutor Role:** Keep your explanations clear, educational, and appropriate to the subject.`;

    const response = await ai.generate({
      model: 'googleai/gemini-2.5-flash',
      system: systemPrompt,
      history: history.map((h) => ({
        role: h.role,
        parts: [{ text: h.content }],
      })),
    });

    return response.text || '';
  }
);
