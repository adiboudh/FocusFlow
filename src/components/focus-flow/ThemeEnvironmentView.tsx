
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
  // console.log('[ThemeEnvironmentView] Rendering. Props:', { themeName, backgroundImageUrl });

  const backgroundStyle: React.CSSProperties = {
    width: '100%',
    height: '100%',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    // Apply image if URL exists, otherwise just the fallback color
    ...(backgroundImageUrl ? { backgroundImage: `url(${backgroundImageUrl})` } : {}),
    // Always have a base background color from the theme.
    // This will show if the image is loading or fails, or if no image URL.
    backgroundColor: 'hsl(var(--background-deep-space-end))',
  };

  return (
    <div
      className={cn(
        // Not fixed, takes full space of its parent (the fullscreen Card)
        'relative w-full h-full flex flex-col items-center justify-between p-4 sm:p-8 transition-all duration-300 ease-in-out z-[60]'
      )}
      style={backgroundStyle}
      data-testid="immersive-view"
    >
      {/* Top Section: Exit Button and Theme Name */}
      <div className="w-full flex justify-between items-start pt-0 px-0 sm:pt-4 sm:px-4"> {/* Adjusted padding for parent taking full space */}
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

      {/* Spacer to push timer to bottom, as justify-between is on the main div */}
      <div className="flex-grow"></div>

      {/* Bottom Section: Timer Display */}
      <div className="w-full max-w-md sm:max-w-lg md:max-w-xl p-4 rounded-lg bg-black/60 backdrop-blur-md shadow-2xl mb-0 sm:mb-10"> {/* Adjusted margin for parent taking full space */}
        <TimerDisplay timeRemainingSeconds={timeRemainingSeconds} />
      </div>
    </div>
  );
}
