
'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { MinusIcon, PlusIcon } from 'lucide-react';

interface InlineTimerEditorProps {
  sessionDurationMinutes: number;
  onDurationChange: (newDuration: number) => void;
}

export function InlineTimerEditor({ sessionDurationMinutes, onDurationChange }: InlineTimerEditorProps) {
  
  const handleIncrement = () => {
    onDurationChange(Math.min(sessionDurationMinutes + 5, 300));
  };

  const handleDecrement = () => {
    onDurationChange(Math.max(sessionDurationMinutes - 5, 5));
  };

  const handleDurationInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(event.target.value, 10);
    if (!isNaN(value) && value >= 1 && value <= 999) {
      onDurationChange(value);
    }
  };
  
  return (
    <div className="flex items-center space-x-2 p-2 rounded-lg bg-card/50 border border-primary/20">
      <Button
        variant="outline"
        size="icon"
        onClick={handleDecrement}
        disabled={sessionDurationMinutes <= 5}
        className="text-primary border-primary/40 hover:bg-primary/10 active:bg-primary/20 h-10 w-10 shrink-0"
        aria-label="Decrease duration by 5 minutes"
      >
        <MinusIcon className="h-5 w-5" />
      </Button>
      <div className="relative">
        <Input
          id="session-duration-inline"
          type="number"
          value={sessionDurationMinutes}
          onChange={handleDurationInputChange}
          min="1"
          max="999"
          className="text-lg h-10 w-20 text-center font-bold appearance-none [-moz-appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
        />
         <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-muted-foreground pointer-events-none">min</span>
      </div>
      <Button
        variant="outline"
        size="icon"
        onClick={handleIncrement}
        disabled={sessionDurationMinutes >= 300}
        className="text-primary border-primary/40 hover:bg-primary/10 active:bg-primary/20 h-10 w-10 shrink-0"
        aria-label="Increase duration by 5 minutes"
      >
        <PlusIcon className="h-5 w-5" />
      </Button>
    </div>
  );
}
