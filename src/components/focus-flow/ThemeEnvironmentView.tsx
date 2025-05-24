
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

  let descriptiveText = "Immerse yourself in focus...";
  let title = themeName;

  if (theme === 'solar') {
    title = "🚀 Solar System Voyage";
    descriptiveText = "Navigate the cosmos. Your journey to productivity begins now. (Mouse: Rotate, Wheel: Zoom)";
  } else if (theme === 'zen') {
    title = "🧘 Zen Garden Focus";
    descriptiveText = "Find tranquility. Let the gentle currents of focus guide you. Breathe deeply...";
  } else if (theme === 'cyber') {
    title = "⟨ DATA STREAM NEXUS ⟩";
    descriptiveText = "Interface with the data stream. Optimize your cognitive flow. System online.";
  }

  return (
    <div
      className={cn(
        'fixed inset-0 z-[100] flex flex-col items-center justify-center p-8 transition-all duration-500 ease-in-out',
        // Add a very obvious fallback background. themeBackgroundClass should override this if its styles are applied.
        'bg-pink-500', // Bright pink for easy visibility during debugging
        themeBackgroundClass, // Apply the specific theme's background class
        // This fallback is for when themeBackgroundClass itself is undefined/null, which shouldn't happen if a theme is selected.
        !themeBackgroundClass && 'bg-background-deep-space-end'
      )}
    >
      <div className="absolute top-4 right-4">
        <Button variant="ghost" size="icon" onClick={onExit} className="text-primary hover:bg-primary/20 bg-background/50 rounded-full p-2">
          <XIcon className="h-8 w-8" />
          <span className="sr-only">Exit Theme View</span>
        </Button>
      </div>

      <div className="flex flex-col items-center justify-center text-center p-6 rounded-lg bg-black/60 backdrop-blur-md shadow-2xl max-w-2xl">
        <h1 className="text-5xl font-bold text-gradient-cyberpunk mb-6">
          {title}
        </h1>
        <p className="text-xl text-primary/80 mb-10 italic">{descriptiveText}</p>
        <div className="my-8 scale-125"> {/* Slightly larger timer */}
          <TimerDisplay timeRemainingSeconds={timeRemainingSeconds} />
        </div>
        <p className="text-lg text-primary/70 mt-6">Stay focused. The universe is watching.</p>
      </div>
    </div>
  );
}
