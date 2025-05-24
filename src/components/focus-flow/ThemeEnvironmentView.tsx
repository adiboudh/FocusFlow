
'use client';

import type React from 'react';
import { cn } from '@/lib/utils';
import { TimerDisplay } from './TimerDisplay';
import { Button } from '@/components/ui/button';
import { XIcon } from 'lucide-react';
import type { Theme } from './FocusFlowApp'; // Assuming Theme type is exported

interface ThemeEnvironmentViewProps {
  theme: Theme;
  themeName: string;
  themeBackgroundClass: string;
  timeRemainingSeconds: number;
  onExit: () => void;
}

export function ThemeEnvironmentView({
  theme,
  themeName,
  themeBackgroundClass,
  timeRemainingSeconds,
  onExit,
}: ThemeEnvironmentViewProps): React.JSX.Element {
  // console.log('ThemeEnvironmentView rendering. Props:', { theme, themeName, themeBackgroundClass, timeRemainingSeconds });

  let title = "Immersive Environment";
  let description = "Focus deeply in your chosen ambiance.";

  if (theme === 'solar') {
    title = "Solar System Voyage";
    description = "Explore the cosmos. Your journey to productivity continues.";
  } else if (theme === 'zen') {
    title = "Zen Garden Focus";
    description = "Find tranquility. Let the gentle currents of focus guide you.";
  } else if (theme === 'cyber') {
    title = "Data Stream Nexus";
    description = "Interface with the data stream. Optimize your cognitive flow.";
  }

  return (
    <div
      className={cn(
        'fixed inset-0 z-[100] flex flex-col items-center justify-center transition-all duration-500 ease-in-out p-4 sm:p-8',
        'bg-[hsl(var(--background-deep-space-end))]', // Explicit dark fallback
        themeBackgroundClass // This should apply on top if its styles are valid
      )}
      data-testid="immersive-view"
    >
      {/* Exit Button - Positioned at the top right */}
      <div className="absolute top-4 right-4 z-[102]">
        <Button
          variant="ghost"
          size="icon"
          onClick={onExit}
          className="text-primary hover:bg-primary/20 bg-background/50 hover:bg-background/70 rounded-full p-2"
          aria-label="Exit Theme View"
        >
          <XIcon className="h-6 w-6 sm:h-8 sm:w-8" />
        </Button>
      </div>

      {/* Main content centered */}
      <div className="flex flex-col items-center justify-center text-center p-4 sm:p-6 rounded-lg bg-black/60 backdrop-blur-md shadow-2xl max-w-md sm:max-w-lg md:max-w-xl">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gradient-cyberpunk mb-4 sm:mb-6">
          {title}
        </h1>
        <p className="text-sm sm:text-base text-primary/80 mb-6 sm:mb-8">
          {description}
        </p>
        <div className="mb-6 sm:mb-8 w-full max-w-xs sm:max-w-sm">
           {/* Ensure TimerDisplay is visible against various backgrounds */}
          <div className="p-2 rounded-lg bg-black/30">
            <TimerDisplay timeRemainingSeconds={timeRemainingSeconds} />
          </div>
        </div>
        <p className="text-xs text-muted-foreground">
          Stay focused. The universe awaits your command.
        </p>
      </div>
    </div>
  );
}
