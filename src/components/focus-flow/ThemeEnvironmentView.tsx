
'use client';

import type React from 'react';
import { cn } from '@/lib/utils';
import { TimerDisplay } from './TimerDisplay';
import { Button } from '@/components/ui/button';
import { XIcon } from 'lucide-react';

interface ThemeEnvironmentViewProps {
  themeName: string;
  backgroundImageUrl: string | null;
  timeRemainingSeconds: number;
  onExit: () => void;
}

export function ThemeEnvironmentView({
  themeName,
  backgroundImageUrl,
  timeRemainingSeconds,
  onExit,
}: ThemeEnvironmentViewProps): React.JSX.Element {
  
  console.log("ThemeEnvironmentView rendering with backgroundImageUrl:", backgroundImageUrl);

  const isDataUrl = backgroundImageUrl?.startsWith('data:');

  return (
    <div
      className={cn(
        // This component fills its parent (the fullscreen Card)
        'relative w-full h-full flex flex-col items-center justify-between p-4 sm:p-8 transition-all duration-300 ease-in-out'
      )}
      style={{ 
        backgroundColor: 'hsl(var(--background-deep-space-end))', // Always have a base dark background
        ...(!isDataUrl && backgroundImageUrl ? { 
            backgroundImage: `url(${backgroundImageUrl})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
        } : {})
      }}
      data-testid="immersive-view"
    >
      {isDataUrl && backgroundImageUrl && (
        // eslint-disable-next-line @next/next/no-img-element
        <img 
          src={backgroundImageUrl} 
          alt={themeName || "Custom theme background"} 
          className="absolute inset-0 w-full h-full object-cover z-0" 
        />
      )}

      {/* UI Elements on top */}
      <div className="relative z-10 w-full flex justify-between items-start pt-0 px-0 sm:pt-4 sm:px-4">
        <div className="p-2 rounded-md bg-black/60 backdrop-blur-sm">
          <p className="text-sm text-primary/80">
            Immersed in: {themeName}
          </p>
        </div>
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

      <div className="relative z-10 flex-grow"></div> {/* Spacer */}

      <div className="relative z-10 w-full max-w-md sm:max-w-lg md:max-w-xl p-4 rounded-lg bg-black/60 backdrop-blur-md shadow-2xl mb-0 sm:mb-10">
        <TimerDisplay timeRemainingSeconds={timeRemainingSeconds} />
      </div>
    </div>
  );
}
