
'use server';
/**
 * @fileOverview Generates quizzes based on a topic or provided notes.
 * All generated questions will be in Multiple Choice Question (MCQ) format.
 *
 * - generateQuiz - A function to generate quiz questions.
 * - QuizInput - The input type for the generateQuiz function.
 * - QuizOutput - The return type for the generateQuiz function (all questions are MCQs).
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Schema for a single Multiple Choice Question
const MCQQuestionSchema = z.object({
  question: z.string().describe('The quiz question.'),
  options: z.array(z.string()).length(4).describe('An array of exactly 4 distinct multiple-choice options.'),
  correctAnswer: z.string().describe('The correct answer to the question. This MUST be one of the options.'),
  questionType: z.string().describe("The type of question. For this quiz, it MUST always be the string 'multiple-choice'."),
});

const QuizInputSchema = z.object({
  inputType: z.enum(['topic', 'notes']).describe("Specifies if the quiz is based on a topic or notes."),
  content: z.string().describe('The topic string or the text notes for quiz generation.'),
  numQuestions: z.number().default(5).describe('The number of questions to generate.'),
  difficulty: z.enum(['easy', 'medium', 'hard']).default('medium').describe('The difficulty level for the quiz, especially for notes-based generation.'),
});
export type QuizInput = z.infer<typeof QuizInputSchema>;

// Output schema ensuring all questions are MCQs
const MCQQuizOutputSchema = z.object({
  questions: z.array(MCQQuestionSchema).describe('An array of generated multiple-choice quiz questions.'),
  quizTitle: z.string().describe('A suitable title for the generated quiz.'),
});
export type QuizOutput = z.infer<typeof MCQQuizOutputSchema>;

export async function generateQuiz(input: QuizInput): Promise<QuizOutput> {
  return quizGenerationFlow(input);
}

// Define a new schema for the prompt input that includes boolean flags
const PromptInputSchema = QuizInputSchema.extend({
  isTopic: z.boolean(),
  isNotes: z.boolean(),
});

const prompt = ai.definePrompt({
  name: 'quizGenerationPrompt',
  input: {schema: PromptInputSchema },
  output: {schema: MCQQuizOutputSchema}, // Use the strict MCQ output schema
  prompt: `You are an expert quiz generator. Your task is to create a {{numQuestions}}-question quiz.
The quiz should help reinforce learning and recall. All questions must be logical and in multiple-choice format.

Input Type: {{inputType}}
{{#if isTopic}}
Topic: {{{content}}}
Please generate insightful and logical multiple-choice questions relevant to this topic.
{{else}}
Notes:
{{{content}}}
Please generate insightful and logical multiple-choice questions based *only* on these notes.
For notes-based quizzes, aim for a {{difficulty}} difficulty level.
{{/if}}

For ALL questions:
1.  The questionType field MUST be the string 'multiple-choice'.
2.  You MUST provide exactly 4 distinct multiple-choice options.
3.  The 'correctAnswer' MUST be one of these 4 options. Ensure the text of the correct answer exactly matches one of the options.
4.  Ensure questions are clear, unambiguous, and test understanding of the provided content.
5.  All questions must be different from each other, with distinct meaning and sense, and not directly related to each other.

Also, provide a suitable 'quizTitle' for this set of questions.
Return the output in the specified JSON format matching the required schema.
`,
});

const quizGenerationFlow = ai.defineFlow(
  {
    name: 'quizGenerationFlow',
    inputSchema: QuizInputSchema,
    outputSchema: MCQQuizOutputSchema, // Flow output is also strictly MCQ
  },
  async (input: QuizInput) => {
    const promptData = {
      ...input,
      isTopic: input.inputType === 'topic',
      isNotes: input.inputType === 'notes',
    };

    const {output} = await prompt(promptData);

    if (!output || !output.questions || output.questions.length === 0) {
      throw new Error('AI failed to generate quiz questions or returned an empty quiz.');
    }

    // Validate that the correct answer is among the options for MCQs
    output.questions.forEach(q => {
      if (q.questionType !== 'multiple-choice') {
        console.warn(`AI Response Warning: questionType was "${q.questionType}" instead of "multiple-choice" for question "${q.question}". Proceeding, but this indicates the LLM deviated from instructions.`);
        // Optionally, you could try to correct it here or throw an error if strictness is paramount.
        // q.questionType = 'multiple-choice'; // Example correction
      }
      if (!q.options || q.options.length !== 4) {
         console.error(`AI Response Error: Question "${q.question}" does not have exactly 4 options. Options: [${q.options ? q.options.join(", ") : 'undefined'}]`);
        throw new Error(`AI generated an invalid MCQ: Question "${q.question}" does not have exactly 4 options. Please try generating the quiz again.`);
      }
      if (!q.options.includes(q.correctAnswer)) {
        console.error(`AI Response Error: Correct answer "${q.correctAnswer}" not in options for question "${q.question}". Options: [${q.options.join(", ")}]`);
        throw new Error(`AI generated an invalid MCQ: Correct answer for question "${q.question}" is not present in its options. Please try generating the quiz again.`);
      }
    });
    return output;
  }
);

