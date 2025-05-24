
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
    // console.log(`PDF base64 data length: ${pdfBase64Data.length}`); // Avoid logging potentially large data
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
          // It's good practice to limit pages if not needed, but Vision API handles full docs.
          // Consider adding `pages: [1, 2, 3, 4, 5]` or similar if you want to limit processed pages for cost/performance.
        },
      ],
    };

    const visionResponse = await axios.post(visionApiUrl, requestBody, {
      headers: { 'Content-Type': 'application/json' },
    });
    
    console.log('Vision API response status:', visionResponse.status);
    // console.log('Vision API response data:', JSON.stringify(visionResponse.data, null, 2)); // Full response for debugging, can be very large

    if (visionResponse.data && visionResponse.data.responses && visionResponse.data.responses.length > 0) {
      const fileResponse = visionResponse.data.responses[0]; 
      
      if (fileResponse.error) {
        console.error('Error in Vision API file response:', fileResponse.error.message, JSON.stringify(fileResponse.error.details || {}));
        throw new Error(`Cloud Vision API error for file: ${fileResponse.error.message}`);
      }

      // The 'responses' field within AnnotateFileResponse contains AnnotateImageResponse for each page
      if (fileResponse.responses && fileResponse.responses.length > 0) {
        fileResponse.responses.forEach((pageResponse: any, index: number) => { 
          if (pageResponse.fullTextAnnotation && pageResponse.fullTextAnnotation.text) {
            extractedText += pageResponse.fullTextAnnotation.text + "\n"; 
            // console.log(`Extracted text from page ${index + 1}`); // Can be verbose
          } else {
            console.warn(`No fullTextAnnotation found for page ${index + 1}. Page response error:`, JSON.stringify(pageResponse.error || {}, null, 2));
          }
        });
        console.log(`Text extracted from ${fileResponse.responses.length} page(s). Total length: ${extractedText.length}`);
      } else {
        console.warn('Vision API fileResponse.responses was empty or undefined. This means no pages were processed or returned annotations. File response error:', JSON.stringify(fileResponse.error || {}, null, 2));
      }
    } else {
      console.warn('Vision API visionResponse.data.responses was empty, undefined, or did not conform to expected structure. Full response:', JSON.stringify(visionResponse.data, null, 2));
      // Check for a top-level error if the structure is unexpected
      if (visionResponse.data && visionResponse.data.error) {
        console.error('Top-level Vision API error in response data:', visionResponse.data.error.message, JSON.stringify(visionResponse.data.error.details || {}));
        throw new Error(`Cloud Vision API error: ${visionResponse.data.error.message}`);
      }
    }

    if (!extractedText.trim()) {
      console.warn('Cloud Vision API did not return any text from the PDF after processing all pages.');
    }
    console.log(`Total extracted ${extractedText.length} characters from PDF for quiz generation.`);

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
    // Re-throw a more specific error or the original if it's already an Error instance
    const errorMessage = error instanceof Error ? error.message : 'Unknown error during PDF text extraction.';
    throw new Error(`Failed to extract text from PDF: ${errorMessage}. Check server logs for details.`);
  }

  // Now generate the quiz using the extracted text
  try {
    const quizContent = extractedText.trim() || "No content was extracted from the PDF.";
    if (quizContent === "No content was extracted from the PDF.") {
        console.warn("Proceeding to generate quiz with placeholder for empty extracted text.");
    }

    console.log(`Generating quiz with ${numQuestions} questions, difficulty: ${difficulty}...`);
    const quizInput: QuizInput = {
      inputType: 'notes', 
      content: quizContent,
      numQuestions: numQuestions,
      difficulty: difficulty,
    };
    const quizOutput = await generateQuiz(quizInput);
    console.log('Quiz generated successfully.');
    return quizOutput;
  } catch (error: any) {
    console.error('Error generating quiz from extracted text. Original error:', error);
    let quizGenErrorMessage = 'Failed to generate quiz from the extracted PDF content.';
    if (error instanceof Error) {
        quizGenErrorMessage = `Quiz generation failed: ${error.message}`;
    } else if (typeof error === 'string') {
        quizGenErrorMessage = `Quiz generation failed: ${error}`;
    }
    throw new Error(quizGenErrorMessage);
  }
}
