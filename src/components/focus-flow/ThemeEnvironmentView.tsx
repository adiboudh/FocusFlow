
'use client';

import type React from 'react';
import { cn } from '@/lib/utils';
import { TimerDisplay } from './TimerDisplay';
import { Button } from '@/components/ui/button';
import { XIcon } from 'lucide-react';
import type { Theme } from './FocusFlowApp'; // Import Theme type

interface ThemeEnvironmentViewProps {
  theme: Theme;
  themeName: string;
  timeRemainingSeconds: number;
  onExit: () => void;
}

const themeBackgroundMap: Record<NonNullable<Theme>, string> = {
  solar: 'theme-solar-bg',
  zen: 'theme-zen-bg',
  cyber: 'theme-cyber-bg',
};

export function ThemeEnvironmentView({
  theme,
  themeName,
  timeRemainingSeconds,
  onExit,
}: ThemeEnvironmentViewProps): React.JSX.Element {
  const backgroundClass = theme ? themeBackgroundMap[theme] : '';

  return (
    <div
      className={cn(
        'fixed inset-0 z-[100] flex flex-col items-center justify-center p-8 transition-all duration-500 ease-in-out',
        backgroundClass,
        'bg-background-deep-space-end' // Fallback background
      )}
    >
      <div className="absolute top-4 right-4">
        <Button variant="ghost" size="icon" onClick={onExit} className="text-primary hover:bg-primary/10">
          <XIcon className="h-8 w-8" />
          <span className="sr-only">Exit Theme View</span>
        </Button>
      </div>

      <div className="flex flex-col items-center justify-center text-center p-6 rounded-lg bg-black/50 backdrop-blur-md shadow-2xl">
        <h1 className="text-4xl font-bold text-gradient-cyberpunk mb-4">
          {themeName}
        </h1>
        <div className="my-8">
          <TimerDisplay timeRemainingSeconds={timeRemainingSeconds} />
        </div>
        <p className="text-lg text-primary/80">Stay focused. The universe is watching.</p>
      </div>
    </div>
  );
}
