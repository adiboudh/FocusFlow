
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
    console.error('GOOGLE_CLOUD_VISION_API_KEY is not set.');
    throw new Error('Google Cloud Vision API key is not configured. Please set GOOGLE_CLOUD_VISION_API_KEY environment variable.');
  }

  let extractedText = '';

  try {
    console.log('Sending PDF to Google Cloud Vision API (files:annotate) for text extraction...');
    console.log(`PDF base64 data length: ${pdfBase64Data.length}`);
    const visionApiUrl = `https://vision.googleapis.com/v1/files:annotate?key=${visionApiKey}`;
    
    const requestBody = {
      requests: [
        {
          inputConfig: {
            mimeType: 'application/pdf',
            content: pdfBase64Data, 
          },
          features: [
            {
              type: 'DOCUMENT_TEXT_DETECTION',
            },
          ],
        },
      ],
    };

    const visionResponse = await axios.post(visionApiUrl, requestBody, {
      headers: { 'Content-Type': 'application/json' },
    });
    
    console.log('Vision API response status:', visionResponse.status);
    // console.log('Vision API response data:', JSON.stringify(visionResponse.data, null, 2)); // Full response for debugging

    if (visionResponse.data && visionResponse.data.responses && visionResponse.data.responses.length > 0) {
      const fileResponse = visionResponse.data.responses[0]; 
      
      if (fileResponse.error) {
        console.error('Error in Vision API file response:', fileResponse.error.message, JSON.stringify(fileResponse.error.details));
        throw new Error(`Cloud Vision API error for file: ${fileResponse.error.message}`);
      }

      if (fileResponse.responses && fileResponse.responses.length > 0) {
        fileResponse.responses.forEach((pageResponse: any, index: number) => { 
          if (pageResponse.fullTextAnnotation && pageResponse.fullTextAnnotation.text) {
            extractedText += pageResponse.fullTextAnnotation.text + "\n"; 
            console.log(`Extracted text from page ${index + 1}`);
          } else {
            console.warn(`No fullTextAnnotation found for page ${index + 1}. Page response:`, JSON.stringify(pageResponse, null, 2));
          }
        });
      } else {
        console.warn('Vision API fileResponse.responses was empty or undefined. File response:', JSON.stringify(fileResponse, null, 2));
      }
    } else {
      console.warn('Vision API visionResponse.data.responses was empty or undefined. Full response:', JSON.stringify(visionResponse.data, null, 2));
      // Check for a top-level error if the structure is unexpected
      if (visionResponse.data && visionResponse.data.error) {
        console.error('Top-level Vision API error in response data:', visionResponse.data.error.message, JSON.stringify(visionResponse.data.error.details));
        throw new Error(`Cloud Vision API error: ${visionResponse.data.error.message}`);
      }
    }


    if (!extractedText.trim()) {
      console.warn('Cloud Vision API did not return any text from the PDF after processing all pages.');
      // Don't throw an error here immediately, let it try to generate quiz with empty text if it comes to that.
      // The generateQuiz flow might handle empty content gracefully or throw its own error.
      // Consider if you want to throw: throw new Error('No text could be extracted from the PDF.');
    }
    console.log(`Total extracted ${extractedText.length} characters from PDF.`);

  } catch (error: any) {
    console.error('Error during Google Cloud Vision API call:');
    if (axios.isAxiosError(error)) {
      console.error('Axios error status:', error.response?.status);
      console.error('Axios error data:', JSON.stringify(error.response?.data, null, 2));
      if (error.response?.data?.error?.message) {
        throw new Error(`Cloud Vision API error: ${error.response.data.error.message}`);
      }
    } else {
      console.error('Non-Axios error:', error.message, error.stack);
    }
    throw new Error('Failed to extract text from PDF using Cloud Vision API. Check server logs for details.');
  }

  // Now generate the quiz using the extracted text
  try {
    if (!extractedText.trim() && numQuestions > 0) {
        // If no text was extracted but questions are requested, it's likely to fail or produce a poor quiz.
        // You might want to throw an error or return a specific QuizOutput indicating no content.
        console.warn("Proceeding to generate quiz with empty extracted text.");
        // Example: throw new Error("Cannot generate quiz: No text was extracted from the PDF.");
    }

    console.log(`Generating quiz with ${numQuestions} questions, difficulty: ${difficulty}...`);
    const quizInput: QuizInput = {
      inputType: 'notes', 
      content: extractedText.trim() || "No content extracted from PDF.", // Provide a default if empty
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
