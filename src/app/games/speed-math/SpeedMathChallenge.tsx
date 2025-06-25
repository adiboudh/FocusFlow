
'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { AppHeaderContent } from '@/components/focus-flow/AppHeaderContent';
import { useIsMobile } from '@/hooks/use-mobile';
import { ArrowLeft, BrainCircuitIcon, AwardIcon, TimerIcon, StarIcon, CheckIcon, XIcon, Gamepad2Icon } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

type GameState = 'menu' | 'playing' | 'levelComplete' | 'gameOver';

interface Question {
  text: string;
  answer: number;
  options: number[];
}

interface GameStats {
  score: number;
  correctAnswers: number;
  totalQuestions: number;
  timeElapsed: number;
}

const LEVEL_TIME = [90, 75, 60]; // Time per level in seconds
const QUESTIONS_PER_LEVEL = 9;

export default function SpeedMathChallenge() {
  const isMobile = useIsMobile();
  const [gameState, setGameState] = useState<GameState>('menu');
  const [currentLevel, setCurrentLevel] = useState(1);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(LEVEL_TIME[0]);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [stats, setStats] = useState<GameStats>({
    score: 0,
    correctAnswers: 0,
    totalQuestions: 0,
    timeElapsed: 0
  });

  const generateOptions = (correctAnswer: number): number[] => {
    const options = new Set<number>([correctAnswer]);
    const range = Math.max(10, Math.floor(Math.abs(correctAnswer) * 0.2));
    while (options.size < 4) {
      const offset = (Math.floor(Math.random() * (range * 2 + 1)) - range) || 1;
      options.add(correctAnswer + offset);
    }
    return Array.from(options).sort(() => Math.random() - 0.5);
  };

  const generateQuestion = useCallback((level: number): Question => {
    let num1: number, num2: number, num3: number;
    let text: string, answer: number;

    switch (level) {
      case 1:
        num1 = Math.floor(Math.random() * 50) + 1;
        num2 = Math.floor(Math.random() * 50) + 1;
        if (Math.random() > 0.5) {
          text = `${num1} + ${num2}`;
          answer = num1 + num2;
        } else {
          [num1, num2] = [Math.max(num1, num2), Math.min(num1, num2)];
          text = `${num1} - ${num2}`;
          answer = num1 - num2;
        }
        break;
      
      case 2:
        num1 = Math.floor(Math.random() * 15) + 2;
        num2 = Math.floor(Math.random() * 15) + 2;
        num3 = Math.floor(Math.random() * 20) + 1;
        if (Math.random() > 0.5) {
          text = `${num1} × ${num2} + ${num3}`;
          answer = num1 * num2 + num3;
        } else {
          text = `${num1} × ${num2} - ${num3}`;
          answer = num1 * num2 - num3;
        }
        break;

      case 3:
        if (Math.random() > 0.5) {
            num1 = Math.floor(Math.random() * 20) + 5;
            num2 = Math.floor(Math.random() * 20) + 5;
            num3 = Math.floor(Math.random() * 8) + 2;
            text = `(${num1} + ${num2}) × ${num3}`;
            answer = (num1 + num2) * num3;
        } else {
            num3 = Math.floor(Math.random() * 8) + 2;
            num2 = Math.floor(Math.random() * 8) + 2;
            num1 = num3 * (Math.floor(Math.random() * 10) + 2);
            text = `${num1} × ${num2} ÷ ${num3}`;
            answer = (num1 * num2) / num3;
        }
        break;
        
      default:
        return generateQuestion(1);
    }
    return { text: text + " = ?", answer, options: generateOptions(answer) };
  }, []);

  const initializeLevel = useCallback(() => {
    const newQuestions = Array(QUESTIONS_PER_LEVEL).fill(null).map(() => generateQuestion(currentLevel));
    setQuestions(newQuestions);
    setCurrentQuestionIndex(0);
    setTimeLeft(LEVEL_TIME[currentLevel - 1] || 60);
  }, [currentLevel, generateQuestion]);

  const handleAnswerSelect = (answer: number) => {
    if (showFeedback) return;
    
    setSelectedAnswer(answer);
    const correct = answer === questions[currentQuestionIndex].answer;
    setIsCorrect(correct);
    setShowFeedback(true);
    
    if (correct) {
      setScore(prev => prev + currentLevel * 10);
      setStats(prev => ({ ...prev, correctAnswers: prev.correctAnswers + 1 }));
    }
    
    setStats(prev => ({ ...prev, totalQuestions: prev.totalQuestions + 1, score: correct ? prev.score + currentLevel * 10 : prev.score }));
    
    setTimeout(() => {
      setShowFeedback(false);
      setSelectedAnswer(null);
      
      if (currentQuestionIndex < QUESTIONS_PER_LEVEL - 1) {
        setCurrentQuestionIndex(prev => prev + 1);
      } else {
        setGameState(currentLevel < 3 ? 'levelComplete' : 'gameOver');
      }
    }, 1500);
  };

  const startGame = () => {
    setGameState('playing');
    setCurrentLevel(1);
    setScore(0);
    setStats({ score: 0, correctAnswers: 0, totalQuestions: 0, timeElapsed: 0 });
    initializeLevel();
  };

  const nextLevel = () => {
    setCurrentLevel(prev => prev + 1);
    setGameState('playing');
    initializeLevel();
  };

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (gameState === 'playing' && timeLeft > 0) {
      timer = setTimeout(() => {
        setTimeLeft(t => t - 1);
        setStats(prev => ({ ...prev, timeElapsed: prev.timeElapsed + 1 }));
      }, 1000);
    } else if (timeLeft === 0) {
      setGameState('gameOver');
    }
    return () => clearTimeout(timer);
  }, [timeLeft, gameState]);

  useEffect(() => {
    if (gameState === 'playing') {
      initializeLevel();
    }
  }, [gameState, currentLevel, initializeLevel]);

  const formatTime = (seconds: number) => `${Math.floor(seconds / 60)}:${(seconds % 60).toString().padStart(2, '0')}`;

  const renderContent = () => {
    switch (gameState) {
      case 'menu':
        return (
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gradient-cyberpunk mb-2">Ready to Challenge Your Mind?</h2>
            <p className="text-lg text-foreground/80 mb-6">3 Levels • 9 Questions Each • Beat the Clock!</p>
            <div className="max-w-md mx-auto space-y-3 mb-8">
              <div className="bg-card/50 rounded-lg p-3 border border-primary/20"><h3 className="font-semibold text-primary">Level 1: Quick Calculation</h3><p className="text-sm text-muted-foreground">Simple addition & subtraction.</p></div>
              <div className="bg-card/50 rounded-lg p-3 border border-primary/20"><h3 className="font-semibold text-primary">Level 2: Operator Priority</h3><p className="text-sm text-muted-foreground">Multiplication with +/-.</p></div>
              <div className="bg-card/50 rounded-lg p-3 border border-primary/20"><h3 className="font-semibold text-primary">Level 3: Brain Burner</h3><p className="text-sm text-muted-foreground">Parentheses and division.</p></div>
            </div>
            <Button onClick={startGame} size="lg" className="btn-light-sweep text-xl px-12 h-14">Start Game</Button>
          </div>
        );
      case 'playing':
        if (questions.length === 0) return null;
        return (
            <div className="w-full max-w-3xl">
                <div className="flex justify-between items-center mb-4 text-white">
                    <div className="bg-primary/20 rounded-full px-4 py-2 text-primary font-bold">Level {currentLevel}</div>
                    <div className="bg-primary/20 rounded-full px-4 py-2 text-primary font-bold">Score: {score}</div>
                    <div className={cn("rounded-full px-4 py-2 font-bold", timeLeft <= 10 ? 'bg-destructive/20 text-destructive animate-pulse' : 'bg-primary/20 text-primary')}>
                        <TimerIcon className="inline mr-2 h-5 w-5" />{formatTime(timeLeft)}
                    </div>
                </div>
                <Progress value={((currentQuestionIndex + 1) / QUESTIONS_PER_LEVEL) * 100} className="mb-6 h-3" indicatorClassName="progress-fill-animated" />
                <div className="text-center mb-8 p-8 bg-card/50 rounded-lg border border-primary/20">
                    <p className="text-sm text-muted-foreground mb-2">Question {currentQuestionIndex + 1} / {QUESTIONS_PER_LEVEL}</p>
                    <h2 className="text-5xl font-bold text-gradient-cyberpunk">{questions[currentQuestionIndex].text}</h2>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    {questions[currentQuestionIndex].options.map((option, index) => (
                        <Button key={index} onClick={() => handleAnswerSelect(option)} disabled={showFeedback}
                        className={cn("h-20 text-3xl font-bold transition-all duration-300 transform",
                            selectedAnswer !== option && "bg-card/70 border border-primary/30 hover:bg-primary/20",
                            selectedAnswer === option && (isCorrect ? 'bg-green-500 hover:bg-green-500' : 'bg-red-500 hover:bg-red-500'),
                            showFeedback && selectedAnswer !== option && "opacity-50"
                        )}>
                            {option}
                        </Button>
                    ))}
                </div>
            </div>
        );
      case 'levelComplete':
        return (
          <div className="text-center">
            <StarIcon className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
            <h2 className="text-4xl font-bold text-gradient-cyberpunk mb-4">Level {currentLevel} Complete!</h2>
            <p className="text-xl text-foreground/80 mb-6">Great job! Ready for the next challenge?</p>
            <Button onClick={nextLevel} size="lg" className="btn-light-sweep text-xl px-12 h-14">Next Level</Button>
          </div>
        );
      case 'gameOver':
        return (
          <div className="text-center">
            <AwardIcon className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
            <h2 className="text-4xl font-bold text-gradient-cyberpunk mb-2">{timeLeft === 0 ? "Time's Up!" : "Challenge Complete!"}</h2>
            <Card className="max-w-sm mx-auto my-6 bg-card/50 p-4">
                <p className="text-lg text-muted-foreground">Final Score</p>
                <p className="text-5xl font-bold text-primary">{score}</p>
                <p className="text-sm text-muted-foreground mt-4">Correct Answers: {stats.correctAnswers} / {stats.totalQuestions}</p>
                <p className="text-sm text-muted-foreground">Time Elapsed: {formatTime(stats.timeElapsed)}</p>
            </Card>
            <Button onClick={startGame} size="lg" className="btn-light-sweep text-xl px-12 h-14">Play Again</Button>
          </div>
        );
    }
  };

  const stickyHeaderFooterClass = "sticky z-[51] backdrop-blur-sm bg-background-deep-space-end/50";

  return (
    <div className="min-h-screen w-screen flex flex-col selection:bg-primary/30 selection:text-primary">
      <Card className="flex-grow flex flex-col holographic-panel-shadow bg-card/80 backdrop-blur-xl">
        <CardHeader
          className={cn(
            "flex flex-row justify-between items-center p-3 border-b border-primary/20 flex-shrink-0",
            !isMobile && `${stickyHeaderFooterClass} top-0`
          )}
        >
          <CardTitle asChild className="text-2xl sm:text-3xl font-black tracking-wider text-gradient-cyberpunk">
            <Link href="/">FocusFlow</Link>
          </CardTitle>
          <AppHeaderContent isMobile={isMobile} />
        </CardHeader>
        
        <CardContent className="p-4 sm:p-6 flex-grow overflow-y-auto flex flex-col items-center justify-center">
            {gameState === 'menu' &&
                <div className="mb-6 text-center">
                    <h2 className="text-3xl font-black tracking-wider text-gradient-cyberpunk flex items-center justify-center">
                        <BrainCircuitIcon className="mr-3 h-8 w-8" />
                        Speed Math Challenge
                    </h2>
                </div>
            }
            {renderContent()}
        </CardContent>
        
        <CardFooter
          className={cn(
            "border-t border-primary/20 pt-4 flex justify-center flex-shrink-0",
            !isMobile && `${stickyHeaderFooterClass} bottom-0`
          )}
        >
          <Button asChild variant="outline" className="btn-neural-reset border-primary/40 hover:bg-primary/10 hover:text-primary">
            <Link href="/games">
                <ArrowLeft className="mr-2 h-5 w-5" />
                Back to Games
            </Link>
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
