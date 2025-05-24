
'use server';
/**
 * @fileOverview Generates quizzes based on a topic or provided notes.
 *
 * - generateQuiz - A function to generate quiz questions.
 * - QuizInput - The input type for the generateQuiz function.
 * - QuizOutput - The return type for the generateQuiz function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const QuizQuestionSchema = z.object({
  question: z.string().describe('The quiz question.'),
  options: z.array(z.string()).optional().describe('An array of 4 multiple-choice options. Required if questionType is multiple-choice.'),
  correctAnswer: z.string().describe('The correct answer to the question. If multiple-choice, this should be one of the provided options.'),
  questionType: z.enum(['multiple-choice', 'open-ended']).describe('The type of question.'),
});

const QuizInputSchema = z.object({
  inputType: z.enum(['topic', 'notes']).describe("Specifies if the quiz is based on a topic or notes."),
  content: z.string().describe('The topic string or the text notes for quiz generation.'),
  numQuestions: z.number().default(5).describe('The number of questions to generate.'),
  difficulty: z.enum(['easy', 'medium', 'hard']).default('medium').describe('The difficulty level for the quiz, especially for notes-based generation.'),
});
export type QuizInput = z.infer<typeof QuizInputSchema>;

const QuizOutputSchema = z.object({
  questions: z.array(QuizQuestionSchema).describe('An array of generated quiz questions.'),
  quizTitle: z.string().describe('A suitable title for the generated quiz.'),
});
export type QuizOutput = z.infer<typeof QuizOutputSchema>;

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
  input: {schema: PromptInputSchema }, // Use the extended schema
  output: {schema: QuizOutputSchema},
  prompt: `You are an expert quiz generator. Your task is to create a {{numQuestions}}-question quiz based on the provided input.
The quiz should help reinforce learning and recall.

Input Type: {{inputType}}
{{#if isTopic}}
Topic: {{{content}}}
Please generate questions relevant to this topic.
{{else}}
Notes:
{{{content}}}
Please generate questions based on these notes. For notes-based quizzes, aim for a {{difficulty}} difficulty level.
{{/if}}

For each question:
1.  Determine if it's best as 'multiple-choice' or 'open-ended'.
2.  If 'multiple-choice', provide exactly 4 distinct options and ensure 'correctAnswer' is one of these options.
3.  If 'open-ended', 'options' array should be omitted or empty. 'correctAnswer' should be a concise ideal answer.
4.  Ensure questions are clear and unambiguous.

Also, provide a suitable 'quizTitle' for this set of questions.
Return the output in the specified JSON format.
`,
});

const quizGenerationFlow = ai.defineFlow(
  {
    name: 'quizGenerationFlow',
    inputSchema: QuizInputSchema, // The flow still accepts the original QuizInput
    outputSchema: QuizOutputSchema,
  },
  async (input: QuizInput) => {
    const promptData = {
      ...input,
      isTopic: input.inputType === 'topic',
      isNotes: input.inputType === 'notes',
    };

    const {output} = await prompt(promptData); // Pass the augmented data to the prompt

    if (!output || !output.questions || output.questions.length === 0) {
      throw new Error('AI failed to generate quiz questions.');
    }
    // Validate that multiple choice questions have options
    output.questions.forEach(q => {
      if (q.questionType === 'multiple-choice' && (!q.options || q.options.length !== 4)) {
        // Attempt to fix or mark as open-ended if options are invalid
        if (q.options && q.options.length > 0 && q.options.length < 4) {
            // If some options, pad or simplify
            q.questionType = 'open-ended';
            q.options = undefined;
        } else {
            q.questionType = 'open-ended';
            q.options = undefined;
        }
        // Fallback: or throw new Error(`Multiple choice question "${q.question}" does not have 4 options.`);
      }
      if (q.questionType === 'multiple-choice' && q.options && !q.options.includes(q.correctAnswer)) {
        // If correct answer not in options, default to first option or make open
         q.questionType = 'open-ended';
         q.options = undefined;
         // Fallback: or throw new Error(`Correct answer for "${q.question}" is not in its options.`);
      }
    });
    return output;
  }
);

