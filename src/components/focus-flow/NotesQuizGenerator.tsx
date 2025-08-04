
'use client';

import React, { useState, useRef } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { BrainIcon, FileTextIcon, Loader2, UploadCloudIcon } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import type { QuizOutput } from '@/ai/flows/quiz-flow'; // For onQuizGenerated prop type
import { processPdfAndGenerateQuiz } from '@/ai/actions/process-pdf-quiz-action';

const MAX_PDF_SIZE_BYTES = 10 * 1024 * 1024; // 10MB limit

interface PdfQuizGeneratorProps {
  onQuizGenerated: (quizData: QuizOutput) => void;
}

export function NotesQuizGenerator({ onQuizGenerated }: PdfQuizGeneratorProps) {
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [pdfBase64Data, setPdfBase64Data] = useState<string | null>(null);
  const [selectedPdfName, setSelectedPdfName] = useState<string | null>(null);
  const [numQuestions, setNumQuestions] = useState(5);
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('medium');
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.type === 'application/pdf') {
        if (file.size > MAX_PDF_SIZE_BYTES) {
          toast({
            title: 'File Too Large',
            description: `Please select a PDF file smaller than ${MAX_PDF_SIZE_BYTES / (1024 * 1024)}MB.`,
            variant: 'destructive',
          });
          setPdfFile(null);
          setPdfBase64Data(null);
          setSelectedPdfName(null);
          if (fileInputRef.current) fileInputRef.current.value = "";
          return;
        }

        setSelectedPdfName(file.name);
        setPdfFile(file); // Store the file object
        
        const reader = new FileReader();
        reader.onloadend = () => {
          const result = reader.result as string;
          // Ensure result is a string and split correctly
          if (typeof result === 'string' && result.includes(',')) {
            const base64String = result.split(',')[1];
            if (!base64String) {
              toast({ title: 'Error reading PDF', description: 'Could not extract base64 data from the file.', variant: 'destructive' });
              setPdfBase64Data(null);
              setSelectedPdfName(null);
              setPdfFile(null);
              if(fileInputRef.current) fileInputRef.current.value = "";
              return;
            }
            setPdfBase64Data(base64String);
          } else {
             toast({ title: 'Error reading PDF', description: 'File content could not be read as a data URL.', variant: 'destructive' });
             setPdfBase64Data(null);
             setSelectedPdfName(null);
             setPdfFile(null);
             if(fileInputRef.current) fileInputRef.current.value = "";
          }
        };
        reader.onerror = () => {
            toast({ title: 'Error reading PDF', description: 'Failed to read the selected PDF file.', variant: 'destructive' });
            setPdfBase64Data(null);
            setSelectedPdfName(null);
            setPdfFile(null);
             if(fileInputRef.current) fileInputRef.current.value = "";
        };
        reader.readAsDataURL(file);

      } else {
        toast({ title: 'Invalid File Type', description: 'Please select a PDF file.', variant: 'destructive' });
        setPdfFile(null);
        setPdfBase64Data(null);
        setSelectedPdfName(null);
        if (fileInputRef.current) fileInputRef.current.value = "";
      }
    }
  };

  const handleSubmit = async () => {
    if (!pdfBase64Data) {
      toast({
        title: 'PDF Required',
        description: 'Please select a PDF file to generate a quiz.',
        variant: 'destructive',
      });
      return;
    }
    setIsGenerating(true);
    try {
      const quizData = await processPdfAndGenerateQuiz({ pdfBase64Data, numQuestions, difficulty });
      onQuizGenerated(quizData);
       toast({
        title: 'Quiz Generated!',
        description: `Your quiz on "${selectedPdfName || 'your PDF'}" is ready.`,
      });
    } catch (error: any) {
      console.error("Failed to generate PDF quiz:", error);
      toast({
        title: 'Quiz Generation Failed',
        description: error.message || 'Could not generate the quiz from the PDF.',
        variant: 'destructive',
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <Card className="shadow-md rounded-lg holographic-panel-shadow">
      <CardHeader>
        <CardTitle className="flex items-center text-xl font-medium text-gradient-cyberpunk">
          <BrainIcon className="mr-2 h-6 w-6 text-primary" />
          PDF Quiz Engine: Analyze & Assimilate
        </CardTitle>
        <CardDescription className="text-foreground/80">
          Upload a PDF document. The AI will extract its content and generate a quiz to test your comprehension.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <Label htmlFor="pdf-upload" className="text-base mb-2 block text-primary">
            <FileTextIcon className="inline mr-2 h-5 w-5" />
            Upload PDF Document
          </Label>
          <div className="relative">
             <Input
                ref={fileInputRef}
                id="pdf-upload"
                type="file"
                accept="application/pdf"
                onChange={handleFileChange}
                className="hidden" 
                disabled={isGenerating}
            />
            <Button asChild variant="outline" className="w-full btn-light-sweep border-primary/40 hover:bg-primary/10 hover:text-primary">
                <label htmlFor="pdf-upload" className="cursor-pointer flex items-center justify-center">
                    <UploadCloudIcon className="mr-2 h-4 w-4" /> {selectedPdfName ? `Selected: ${selectedPdfName.substring(0,30)}${selectedPdfName.length > 30 ? '...' : ''}` : "Select PDF File"}
                </label>
            </Button>
          </div>
          <p className="text-xs text-muted-foreground mt-1.5">
            Max file size: {MAX_PDF_SIZE_BYTES / (1024 * 1024)}MB. Large files may take longer. (Google Vision API limit for inline content is ~20MB total request size).
          </p>
          {selectedPdfName && !pdfBase64Data && !isGenerating && (
            <p className="text-xs text-yellow-400 mt-1">Processing PDF... please wait.</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="num-questions" className="text-base text-primary">
            Number of Questions: <span className="font-bold text-accent">{numQuestions}</span>
          </Label>
          <Slider
            id="num-questions"
            min={5}
            max={10}
            step={1}
            value={[numQuestions]}
            onValueChange={(value) => setNumQuestions(value[0])}
            disabled={isGenerating}
            className="my-3"
            aria-label="Number of questions for the quiz"
          />
        </div>
        
        <div className="flex items-center space-x-3">
          <span className="text-sm font-medium text-muted-foreground">Difficulty:</span>
          {(['easy', 'medium', 'hard'] as const).map((level) => (
            <Button
              key={level}
              variant={difficulty === level ? 'default' : 'outline'}
              size="sm"
              onClick={() => setDifficulty(level)}
              disabled={isGenerating}
              className={difficulty === level ? 'btn-light-sweep' : 'border-primary/40 hover:bg-primary/10'}
            >
              {level.charAt(0).toUpperCase() + level.slice(1)}
            </Button>
          ))}
        </div>

      </CardContent>
      <CardFooter>
        <Button
          onClick={handleSubmit}
          className="w-full btn-light-sweep text-lg py-3"
          disabled={isGenerating || !pdfBase64Data}
        >
          {isGenerating ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Generating Cognitive Test...
            </>
          ) : (
            <>
              <BrainIcon className="mr-2 h-5 w-5" /> Generate Quiz from PDF
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
