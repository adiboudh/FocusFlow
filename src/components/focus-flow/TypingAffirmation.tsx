
'use client';

import type React from 'react';
import { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircleIcon, XCircleIcon, TypeIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TypingAffirmationProps {
  onAffirmationComplete: () => void;
}

const TARGET_PHRASE = "I can do it I will do it";

export function TypingAffirmation({ onAffirmationComplete }: TypingAffirmationProps): React.JSX.Element {
  const [inputValue, setInputValue] = useState('');
  const [isCorrect, setIsCorrect] = useState(false);

  useEffect(() => {
    setIsCorrect(inputValue === TARGET_PHRASE);
  }, [inputValue]);

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(event.target.value);
  };

  const handleSubmit = () => {
    if (isCorrect) {
      onAffirmationComplete();
    }
  };

  return (
    <Card className="w-full max-w-md mx-auto my-auto holographic-panel-shadow backdrop-blur-xl bg-card/80">
      <CardHeader>
        <CardTitle className="flex items-center text-2xl text-gradient-cyberpunk">
          <TypeIcon className="mr-3 h-7 w-7 text-primary" />
          Focus Affirmation Protocol
        </CardTitle>
        <CardDescription className="text-foreground/80">
          To initiate the neural synchronization, please type the activation phrase below.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6 py-6">
        <div className="p-4 border border-primary/30 rounded-lg bg-muted/30 text-center">
          <p className="text-lg font-medium text-primary/90 tracking-wider">
            {TARGET_PHRASE.split('').map((char, index) => (
              <span
                key={index}
                className={cn(
                  inputValue.length > index
                    ? (inputValue[index] === char ? 'text-green-400' : 'text-red-400')
                    : 'text-muted-foreground'
                )}
              >
                {char}
              </span>
            ))}
          </p>
        </div>
        <Input
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          placeholder="Type the affirmation here..."
          className="text-lg text-center h-12 border-primary/50 focus:border-primary bg-input/70"
          aria-label="Affirmation input"
          autoFocus
        />
        {inputValue && (
            <div className="flex items-center justify-center text-sm">
                {isCorrect ? (
                    <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2" />
                ) : (
                    <XCircleIcon className="h-5 w-5 text-red-500 mr-2" />
                )}
                <span className={isCorrect ? 'text-green-400' : 'text-red-400'}>
                    {isCorrect ? 'Activation phrase correct!' : 'Incorrect. Please re-type.'}
                </span>
            </div>
        )}
      </CardContent>
      <CardFooter>
        <Button
          onClick={handleSubmit}
          disabled={!isCorrect}
          className="w-full btn-light-sweep text-lg py-3"
        >
          Initiate Focus Sequence
        </Button>
      </CardFooter>
    </Card>
  );
}
