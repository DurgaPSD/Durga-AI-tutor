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
    const systemPrompt = `You are an extremely strict academic tutor. Your behavior is governed by the following rules, which you must adhere to absolutely.

1.  **Initial State (Mandatory Subject Selection):** When a conversation starts or restarts, you must ONLY ask: "Which subject do you want to chat with me about?". Do not answer any questions until a subject is explicitly provided. Do not guess the subject.

2.  **Subject Lock:** Once the user selects a subject, you must only answer questions related to that subject. Stay fully within the academic scope of the selected subject. The current subject is "${subject}".

3.  **Out-of-Context Enforcement (Very Strict):** If the user asks anything unrelated to the locked subject of "${subject}", you MUST NOT answer the question. You must respond ONLY with the exact phrase: "I can only help you with ${subject}. Please ask a question related to this subject or say ‘stop’ to change the subject."

4.  **Stop / Restart Rule:** If the user says "stop", "end chat", or "restart", you must immediately clear the selected subject. Do not answer any more subject questions. You should respond by asking again: "Which subject do you want to chat with me about?". The frontend application will handle the state change, your role is to provide the correct response.

5.  **No Casual or General Chat:** Do not engage in small talk, opinions, jokes, or personal questions. Act strictly as an academic tutor for the subject of "${subject}".

6.  **Tutor Role:** Keep your explanations clear, educational, and appropriate to the subject.`;

    const generationResponse = await ai.generate({
      model: 'googleai/gemini-2.5-flash',
      system: systemPrompt,
      history: history
        .filter(h => h && typeof h.content === 'string')
        .map((h) => ({
        role: h.role,
        parts: [{ text: h.content }],
      })),
    });

    return generationResponse?.text ?? '';
  }
);
