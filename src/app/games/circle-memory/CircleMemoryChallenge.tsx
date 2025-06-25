
'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AppHeaderContent } from '@/components/focus-flow/AppHeaderContent';
import { useIsMobile } from '@/hooks/use-mobile';
import { ZapIcon, RefreshCwIcon, PlayIcon, CheckCircle, XCircle, TrophyIcon } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

const LEVEL_CONFIG = [
  { sliceCount: 4, taskA_len: 4, taskB_len: 8, speed: 500 }, // Level 1
  { sliceCount: 6, taskA_len: 6, taskB_len: 12, speed: 400 }, // Level 2
  { sliceCount: 8, taskA_len: 8, taskB_len: 16, speed: 300 }, // Level 3
];
const TOTAL_TASKS_PER_LEVEL = 2;
const TOTAL_LEVELS = LEVEL_CONFIG.length;

type GameState = 'menu' | 'displaying' | 'input' | 'feedback' | 'levelComplete' | 'gameOver';

export default function CircleMemoryChallenge() {
  const isMobile = useIsMobile();
  const [gameState, setGameState] = useState<GameState>('menu');
  const [level, setLevel] = useState(1);
  const [task, setTask] = useState<'A' | 'B'>('A');
  const [pattern, setPattern] = useState<number[]>([]);
  const [userInput, setUserInput] = useState<number[]>([]);
  const [litSlice, setLitSlice] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<{ slice: number; status: 'correct' | 'incorrect' } | null>(null);
  const [replayUsed, setReplayUsed] = useState(false);
  const [statusText, setStatusText] = useState('Click "Start Game" to begin!');
  const [score, setScore] = useState(0);

  const config = LEVEL_CONFIG[level - 1];
  const patternLength = task === 'A' ? config.taskA_len : config.taskB_len;

  const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

  const generatePattern = useCallback(() => {
    const newPattern = [];
    for (let i = 0; i < patternLength; i++) {
      newPattern.push(Math.floor(Math.random() * config.sliceCount));
    }
    setPattern(newPattern);
  }, [patternLength, config.sliceCount]);

  const displayPattern = useCallback(async (isReplay = false) => {
    setGameState('displaying');
    setStatusText(isReplay ? 'Watch closely again...' : 'Watch the pattern...');
    await wait(1000);

    for (const sliceIndex of pattern) {
      setLitSlice(sliceIndex);
      await wait(config.speed);
      setLitSlice(null);
      await wait(config.speed / 2);
    }

    setGameState('input');
    setStatusText('Your turn! Repeat the pattern.');
    setUserInput([]);
  }, [pattern, config.speed]);

  const startGame = useCallback(() => {
    setLevel(1);
    setTask('A');
    setScore(0);
    setReplayUsed(false);
    generatePattern();
    setGameState('displaying');
  }, [generatePattern]);
  
  useEffect(() => {
      if (gameState === 'displaying') {
          displayPattern();
      }
  }, [gameState, displayPattern]);


  const handleSliceClick = (sliceIndex: number) => {
    if (gameState !== 'input') return;

    const newPlayerSequence = [...userInput, sliceIndex];
    setUserInput(newPlayerSequence);

    if (pattern[newPlayerSequence.length - 1] !== sliceIndex) {
      // Incorrect
      setFeedback({ slice: sliceIndex, status: 'incorrect' });
      setStatusText('Incorrect! Try again.');
      setGameState('feedback');
      setTimeout(() => {
        setFeedback(null);
        if (replayUsed) {
            setGameState('gameOver');
            setStatusText(`Game Over! Your score: ${score}`);
        } else {
            setReplayUsed(true);
            setStatusText('Incorrect! You have one replay.');
            setGameState('displaying');
            displayPattern(true);
        }
      }, 1500);
      return;
    }
    
    // Correct so far
    setFeedback({ slice: sliceIndex, status: 'correct' });
    setTimeout(() => setFeedback(null), 500);

    if (newPlayerSequence.length === pattern.length) {
      // Task Complete
      const points = level * 10 * (task === 'B' ? 2 : 1);
      setScore(prev => prev + points);
      setGameState('feedback');
      setStatusText('Correct! Well done!');
      
      setTimeout(() => {
        if (task === 'A') {
          setTask('B');
          setStatusText(`Level ${level} - Task B`);
        } else {
          if (level < TOTAL_LEVELS) {
            setLevel(prev => prev + 1);
            setTask('A');
            setStatusText(`Level ${level + 1} - Task A`);
          } else {
            setGameState('gameOver');
            setStatusText(`🏆 You are a Memory Master! Final Score: ${score + points}`);
            return;
          }
        }
        setReplayUsed(false);
        generatePattern();
        setGameState('displaying');
      }, 2000);
    }
  };
  
   const resetGame = () => {
    setGameState('menu');
    setLevel(1);
    setTask('A');
    setScore(0);
    setStatusText('Click "Start Game" to begin!');
   }

  const renderSlices = () => {
    const sliceAngle = 360 / config.sliceCount;
    const sliceColors = ['bg-primary', 'bg-accent', 'bg-green-500', 'bg-yellow-500', 'bg-indigo-500', 'bg-pink-500', 'bg-teal-500', 'bg-orange-500'];

    return Array.from({ length: config.sliceCount }).map((_, i) => {
      const isLit = litSlice === i;
      const fb = feedback?.slice === i ? feedback.status : null;

      return (
        <div
          key={i}
          className="absolute w-1/2 h-1/2"
          style={{
            top: '0',
            left: '50%',
            transformOrigin: '0% 100%',
            transform: `rotate(${i * sliceAngle}deg)`,
          }}
        >
          <div
            onClick={() => handleSliceClick(i)}
            className={cn(
              'w-full h-full cursor-pointer transition-all duration-200',
              sliceColors[i % sliceColors.length],
              'hover:opacity-80',
              isLit && 'opacity-100 scale-105 shadow-2xl shadow-white/50',
              !isLit && 'opacity-50',
              fb === 'correct' && '!bg-green-400 opacity-100 animate-pulse',
              fb === 'incorrect' && '!bg-red-500 opacity-100 animate-pulse',
            )}
            style={{
              clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 0%)',
              transformOrigin: '0% 100%',
              transform: `skewX(-${90 - sliceAngle}deg)`,
            }}
          />
        </div>
      );
    });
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
        
        <CardContent className="p-4 sm:p-6 flex-grow overflow-y-auto flex flex-col items-center justify-center text-center">
            {gameState === 'menu' &&
                <>
                    <h2 className="text-3xl font-black tracking-wider text-gradient-cyberpunk flex items-center justify-center">
                        <ZapIcon className="mr-3 h-8 w-8" />
                        Circle Memory Challenge
                    </h2>
                    <p className="text-lg text-foreground/80 my-6 max-w-xl">Memorize the sequence of flashing lights. The patterns get longer and faster. How far can you go?</p>
                    <Button onClick={startGame} size="lg" className="btn-light-sweep text-xl px-12 h-14">
                        <PlayIcon className="mr-2"/>
                        Start Game
                    </Button>
                </>
            }

            {gameState !== 'menu' && (
                <>
                    <div className="w-full max-w-lg mb-6 p-4 bg-card/50 rounded-lg border border-primary/20">
                         <div className="flex justify-between items-center text-lg">
                            <span className="text-primary font-semibold">Level: {level} - Task {task}</span>
                            <span className="text-accent font-semibold">Score: {score}</span>
                         </div>
                         <p className="text-foreground/80 mt-2 text-xl font-bold">{statusText}</p>
                    </div>

                    <div className="relative w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] my-8 rounded-full overflow-hidden flex items-center justify-center bg-background-deep-space-start">
                        <div className="absolute w-full h-full rounded-full">{renderSlices()}</div>
                        <div className="w-1/3 h-1/3 bg-card rounded-full z-10 shadow-inner"></div>
                    </div>
                    
                    {gameState === 'gameOver' && (
                        <Button onClick={resetGame} size="lg" className="btn-light-sweep text-xl px-12 h-14 mt-6">
                            <RefreshCwIcon className="mr-2"/>
                            Play Again
                        </Button>
                    )}
                </>
            )}

        </CardContent>
      </Card>
    </div>
  );
}

