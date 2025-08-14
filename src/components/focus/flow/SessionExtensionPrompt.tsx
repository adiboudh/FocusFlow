
'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ClockIcon, CheckIcon, XIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SessionExtensionPromptProps {
  isVisible: boolean;
  onExtend: (minutes: number) => void;
  onDecline: () => void;
  onClose: () => void;
}

const AUTOCLOSE_TIMEOUT = 15000; // 15 seconds

export function SessionExtensionPrompt({ isVisible, onExtend, onDecline, onClose }: SessionExtensionPromptProps) {
  const [minutes, setMinutes] = useState(10);
  const [progress, setProgress] = useState(100);

  useEffect(() => {
    if (!isVisible) {
      setProgress(100);
      return;
    }

    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev <= 0) {
          clearInterval(interval);
          // Defer the onDecline call to prevent updating the parent during the child's render cycle.
          setTimeout(() => onDecline(), 0);
          return 0;
        }
        return prev - (100 / (AUTOCLOSE_TIMEOUT / 100)); // Decrement based on timeout
      });
    }, 100);

    return () => clearInterval(interval);
  }, [isVisible, onDecline]);

  const handleExtend = () => {
    if (minutes > 0) {
      onExtend(minutes);
    }
    onClose();
  };

  if (!isVisible) {
    return null;
  }

  return (
    <div className="fixed top-1/2 right-4 -translate-y-1/2 z-[100] w-72">
      <Card className="holographic-panel-shadow animate-in fade-in-0 slide-in-from-right-10 duration-500">
        <div 
            className="absolute bottom-0 left-0 h-1 bg-accent/80"
            style={{width: `${progress}%`, transition: 'width 100ms linear'}}
        />
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center text-primary text-lg">
            <ClockIcon className="mr-2 h-5 w-5" />
            Keep the Flow?
          </CardTitle>
          <CardDescription className="text-foreground/80 text-sm">
            Extend your focus session?
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center space-x-2">
            <Input
              type="number"
              value={minutes}
              onChange={(e) => setMinutes(Math.max(1, parseInt(e.target.value) || 1))}
              className="h-9 w-20 text-center"
              min="1"
            />
            <span className="text-muted-foreground">minutes</span>
          </div>
          <div className="flex justify-between space-x-2">
            <Button size="sm" onClick={handleExtend} className="flex-1 btn-light-sweep">
              <CheckIcon className="mr-1 h-4 w-4" /> Yes
            </Button>
            <Button size="sm" variant="outline" onClick={onDecline} className="flex-1">
              <XIcon className="mr-1 h-4 w-4" /> No
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
