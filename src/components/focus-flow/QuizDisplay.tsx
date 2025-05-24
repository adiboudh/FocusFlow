
'use client';

import React, { useState, useEffect } from 'react';
import { type QuizOutput } from '@/ai/flows/quiz-flow';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { ArrowRightIcon, CheckCircleIcon, XCircleIcon, Loader2 } from 'lucide-react';

interface QuizDisplayProps {
  quizData: QuizOutput | null;
  onQuizComplete: (answers: UserAnswer[]) => void; // For now, just sends answers
  onCancel: () => void;
  isLoading?: boolean;
  userAnswers: UserAnswer[]; // Added prop
}

export interface UserAnswer {
  questionIndex: number;
  answer: string;
}

export function QuizDisplay({ quizData, onQuizComplete, onCancel, isLoading, userAnswers: userAnswersProp }: QuizDisplayProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  // internalUserAnswers is used for collecting answers during the quiz
  const [internalUserAnswers, setInternalUserAnswers] = useState<UserAnswer[]>([]);
  const [selectedOption, setSelectedOption] = useState<string | undefined>(undefined);
  const [openAnswer, setOpenAnswer] = useState<string>('');
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    // Reset local state if quizData changes (new quiz loaded)
    setCurrentQuestionIndex(0);
    setInternalUserAnswers([]);
    setSelectedOption(undefined);
    setOpenAnswer('');
    // If userAnswersProp is provided and non-empty, and quizData is present, assume we are in results mode.
    if (quizData && userAnswersProp && userAnswersProp.length > 0 && userAnswersProp.length === quizData.questions.length) {
      setShowResults(true);
    } else {
      setShowResults(false);
    }
  }, [quizData, userAnswersProp]);

  if (isLoading) {
    return (
      <div className="fixed inset-0 z-[150] flex flex-col items-center justify-center bg-background/80 backdrop-blur-sm">
        <Loader2 className="h-16 w-16 animate-spin text-primary mb-4" />
        <p className="text-xl text-foreground">Generating your quiz...</p>
      </div>
    );
  }

  if (!quizData || quizData.questions.length === 0) {
    return (
       <div className="fixed inset-0 z-[150] flex flex-col items-center justify-center bg-background/80 backdrop-blur-sm p-6">
        <Card className="w-full max-w-lg holographic-panel-shadow">
          <CardHeader>
            <CardTitle>Quiz Not Available</CardTitle>
          </CardHeader>
          <CardContent>
            <p>Could not load or generate the quiz. Please try again later.</p>
          </CardContent>
          <CardFooter>
            <Button onClick={onCancel} className="w-full btn-neural-reset">Close</Button>
          </CardFooter>
        </Card>
      </div>
    );
  }

  const currentQuestion = quizData.questions[currentQuestionIndex];

  const handleNextQuestion = () => {
    let answer = '';
    if (currentQuestion.questionType === 'multiple-choice') {
      answer = selectedOption || '';
    } else { // Assuming open-ended if not multiple-choice
      answer = openAnswer.trim();
    }

    const newCollectedAnswers = [...internalUserAnswers];
    const existingAnswerIndex = newCollectedAnswers.findIndex(ua => ua.questionIndex === currentQuestionIndex);
    if (existingAnswerIndex > -1) {
      newCollectedAnswers[existingAnswerIndex].answer = answer;
    } else {
      newCollectedAnswers.push({ questionIndex: currentQuestionIndex, answer });
    }
    setInternalUserAnswers(newCollectedAnswers);

    setSelectedOption(undefined);
    setOpenAnswer('');

    if (currentQuestionIndex < quizData.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      // Last question answered
      onQuizComplete(newCollectedAnswers); // Pass final collected answers to parent
      setShowResults(true);
    }
  };

  const handleOptionChange = (value: string) => {
    setSelectedOption(value);
  };
  
  const isAnswered = () => {
    if (currentQuestion.questionType === 'multiple-choice') return !!selectedOption;
    return openAnswer.trim() !== '';
  };

  if (showResults) {
    // When showing results, use userAnswersProp which contains the completed set from FocusFlowApp
    return (
      <div className="fixed inset-0 z-[150] flex items-center justify-center bg-background/90 backdrop-blur-md p-4 overflow-y-auto">
        <Card className="w-full max-w-2xl holographic-panel-shadow">
          <CardHeader>
            <CardTitle className="text-2xl text-gradient-cyberpunk">{quizData.quizTitle} - Results</CardTitle>
            <CardDescription>Here's how you did:</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6 max-h-[70vh] overflow-y-auto p-6">
            {quizData.questions.map((q, index) => {
              const userAnswerObj = userAnswersProp.find(ua => ua.questionIndex === index);
              const userAnswerText = userAnswerObj ? userAnswerObj.answer : "Not Answered";
              const isCorrect = userAnswerText.toLowerCase() === q.correctAnswer.toLowerCase();

              return (
                <div key={index} className="p-4 rounded-lg border bg-card/80">
                  <p className="font-semibold text-primary mb-1">Question {index + 1}: {q.question}</p>
                  {q.questionType === 'multiple-choice' && q.options && (
                    <ul className="list-disc pl-5 text-sm space-y-1 mb-2">
                      {q.options.map(opt => (
                        <li key={opt} className={`${opt === q.correctAnswer ? 'text-green-400' : ''} ${opt === userAnswerText && opt !== q.correctAnswer ? 'text-red-400' : ''}`}>
                          {opt}
                        </li>
                      ))}
                    </ul>
                  )}
                  <p className="text-sm">Your answer: <span className={`font-medium ${isCorrect ? 'text-green-500' : 'text-red-500'}`}>{userAnswerText}</span>
                    {isCorrect ? <CheckCircleIcon className="inline h-4 w-4 ml-1" /> : <XCircleIcon className="inline h-4 w-4 ml-1" />}
                  </p>
                  {!isCorrect && <p className="text-sm text-green-400">Correct answer: {q.correctAnswer}</p>}
                </div>
              );
            })}
          </CardContent>
          <CardFooter>
            <Button onClick={onCancel} className="w-full btn-neural-reset">Close Results</Button>
          </CardFooter>
        </Card>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center bg-background/90 backdrop-blur-md p-4">
      <Card className="w-full max-w-xl holographic-panel-shadow">
        <CardHeader>
          <CardTitle className="text-2xl text-gradient-cyberpunk">{quizData.quizTitle}</CardTitle>
          <CardDescription>
            Question {currentQuestionIndex + 1} of {quizData.questions.length}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 p-6">
          <p className="text-lg font-semibold text-foreground">{currentQuestion.question}</p>
          {currentQuestion.questionType === 'multiple-choice' && currentQuestion.options && (
            <RadioGroup value={selectedOption} onValueChange={handleOptionChange} className="space-y-2">
              {currentQuestion.options.map((option, index) => (
                <div key={index} className="flex items-center space-x-2 p-3 rounded-md border border-input hover:bg-accent/50 transition-colors">
                  <RadioGroupItem value={option} id={`q${currentQuestionIndex}-option${index}`} />
                  <Label htmlFor={`q${currentQuestionIndex}-option${index}`} className="text-base text-foreground cursor-pointer flex-1">
                    {option}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          )}
          {currentQuestion.questionType !== 'multiple-choice' && ( // Assume open-ended
            <Textarea
              value={openAnswer}
              onChange={(e) => setOpenAnswer(e.target.value)}
              placeholder="Type your answer here..."
              className="text-base min-h-[100px]"
            />
          )}
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button variant="outline" onClick={onCancel} className="btn-neural-reset">Cancel Quiz</Button>
          <Button onClick={handleNextQuestion} disabled={!isAnswered()} className="btn-light-sweep">
            {currentQuestionIndex < quizData.questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
            <ArrowRightIcon className="ml-2 h-5 w-5" />
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
