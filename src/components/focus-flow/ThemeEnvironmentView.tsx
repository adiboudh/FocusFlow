
'use client';

import type React from 'react';
import { cn } from '@/lib/utils';
import { TimerDisplay } from './TimerDisplay';
import { Button } from '@/components/ui/button';
import { XIcon } from 'lucide-react';

interface ThemeEnvironmentViewProps {
  themeName: string;
  backgroundImageUrl: string;
  timeRemainingSeconds: number;
  onExit: () => void;
}

export function ThemeEnvironmentView({
  themeName,
  backgroundImageUrl,
  timeRemainingSeconds,
  onExit,
}: ThemeEnvironmentViewProps): React.JSX.Element {
  // console.log('ThemeEnvironmentView rendering. Props:', { themeName, backgroundImageUrl, timeRemainingSeconds });

  return (
    <div
      className={cn(
        'fixed inset-0 z-[100] flex flex-col items-center justify-end pb-10 sm:pb-20 transition-all duration-500 ease-in-out p-4 sm:p-8',
        'bg-background-deep-space-end' // Default dark background
      )}
      style={{
        backgroundImage: `url(${backgroundImageUrl})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
      data-testid="immersive-view"
    >
      {/* Exit Button - Positioned at the top right */}
      <div className="absolute top-4 right-4 z-[102]">
        <Button
          variant="ghost"
          size="icon"
          onClick={onExit}
          className="text-primary hover:bg-primary/20 bg-background/50 hover:bg-background/70 rounded-full p-2"
          aria-label="Exit Immersive Theme View"
        >
          <XIcon className="h-6 w-6 sm:h-8 sm:w-8" />
        </Button>
      </div>

      {/* Timer display at the bottom */}
      <div className="w-full max-w-md sm:max-w-lg md:max-w-xl p-4 rounded-lg bg-black/60 backdrop-blur-md shadow-2xl">
        <TimerDisplay timeRemainingSeconds={timeRemainingSeconds} />
      </div>
       <p className="text-sm text-primary/80 mt-2">
          Immersed in: {themeName}
        </p>
    </div>
  );
}
