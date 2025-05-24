
'use server';
/**
 * @fileOverview Server action to process a PDF, extract text using Google Cloud Vision API,
 * and then generate a quiz using the generateQuiz Genkit flow.
 */

import axios from 'axios';
import { z } from 'zod';
import { generateQuiz, type QuizInput, type QuizOutput } from '@/ai/flows/quiz-flow';

const ProcessPdfQuizInputSchema = z.object({
  pdfBase64Data: z.string().describe('The PDF file content encoded as a base64 string.'),
  numQuestions: z.number().min(1).max(15).describe('The desired number of questions for the quiz.'),
  difficulty: z.enum(['easy', 'medium', 'hard']).default('medium').describe('The difficulty level for the quiz.'),
});
export type ProcessPdfQuizInput = z.infer<typeof ProcessPdfQuizInputSchema>;

export async function processPdfAndGenerateQuiz(input: ProcessPdfQuizInput): Promise<QuizOutput> {
  const validatedInput = ProcessPdfQuizInputSchema.parse(input);
  const { pdfBase64Data, numQuestions, difficulty } = validatedInput;

  const visionApiKey = process.env.GOOGLE_CLOUD_VISION_API_KEY;

  if (!visionApiKey) {
    throw new Error('Google Cloud Vision API key is not configured. Please set GOOGLE_CLOUD_VISION_API_KEY environment variable.');
  }

  let extractedText = '';

  try {
    console.log('Sending PDF to Google Cloud Vision API for text extraction...');
    const visionApiUrl = `https://vision.googleapis.com/v1/files:annotate?key=${visionApiKey}`;
    
    const requestBody = {
      requests: [
        {
          inputConfig: {
            mimeType: 'application/pdf',
            content: pdfBase64Data, // Base64 string of the PDF content
          },
          features: [
            {
              type: 'DOCUMENT_TEXT_DETECTION',
            },
          ],
          // Optional: Specify page ranges if needed, e.g. pages: [1, 2, 3, 4, 5]
        },
      ],
    };

    const visionResponse = await axios.post(visionApiUrl, requestBody, {
      headers: { 'Content-Type': 'application/json' },
    });
    
    // Correctly parse the response for files:annotate with PDFs
    // The main 'responses' array contains one AnnotateFileResponse for each file in the request.
    // Each AnnotateFileResponse then contains a 'responses' array of AnnotateImageResponse, one for each page.
    if (visionResponse.data.responses && visionResponse.data.responses.length > 0) {
      const fileResponse = visionResponse.data.responses[0]; // Assuming one PDF file was sent in the batch
      if (fileResponse.responses && fileResponse.responses.length > 0) {
        fileResponse.responses.forEach((pageResponse: any) => { // Iterate through each page's AnnotateImageResponse
          if (pageResponse.fullTextAnnotation && pageResponse.fullTextAnnotation.text) {
            extractedText += pageResponse.fullTextAnnotation.text + "\n"; // Append text from each page
          }
        });
      } else if (fileResponse.error) {
        // Handle error specific to this file processing
        console.error('Error in Vision API file response:', fileResponse.error.message);
        throw new Error(`Cloud Vision API error for file: ${fileResponse.error.message}`);
      }
    }


    if (!extractedText.trim()) {
      console.warn('Cloud Vision API did not return any text from the PDF.');
      throw new Error('No text could be extracted from the PDF. The PDF might be image-based without machine-readable text, or empty, or an API error occurred.');
    }
    console.log(`Extracted ${extractedText.length} characters from PDF.`);

  } catch (error: any) {
    console.error('Error calling Google Cloud Vision API:', error.response?.data || error.message);
    if (axios.isAxiosError(error) && error.response?.data?.error?.message) {
        throw new Error(`Cloud Vision API error: ${error.response.data.error.message}`);
    }
    throw new Error('Failed to extract text from PDF using Cloud Vision API.');
  }

  // Now generate the quiz using the extracted text
  try {
    console.log(`Generating quiz with ${numQuestions} questions, difficulty: ${difficulty}...`);
    const quizInput: QuizInput = {
      inputType: 'notes', // We treat extracted PDF text as 'notes'
      content: extractedText,
      numQuestions: numQuestions,
      difficulty: difficulty,
    };
    const quizOutput = await generateQuiz(quizInput);
    console.log('Quiz generated successfully.');
    return quizOutput;
  } catch (error: any) {
    console.error('Error generating quiz from extracted text:', error.message);
    throw new Error('Failed to generate quiz from the extracted PDF content.');
  }
}
