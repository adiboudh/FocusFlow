
'use client';

import type React from 'react';
import { cn } from '@/lib/utils';
import { TimerDisplay } from './TimerDisplay'; // Will be unused in this debug version
import { Button } from '@/components/ui/button'; // Will be unused in this debug version
import { XIcon } from 'lucide-react'; // Will be unused in this debug version
import type { Theme } from './FocusFlowApp';

interface ThemeEnvironmentViewProps {
  theme: Theme; // Will be unused in this debug version
  themeName: string; // Will be unused in this debug version
  themeBackgroundClass: string; // Will be unused in this debug version
  timeRemainingSeconds: number; // Will be unused in this debug version
  onExit: () => void; // Will be unused in this debug version
}

export function ThemeEnvironmentView({
  theme,
  themeName,
  themeBackgroundClass,
  timeRemainingSeconds,
  onExit,
}: ThemeEnvironmentViewProps): React.JSX.Element {
  console.log('ThemeEnvironmentView rendering. Props:', { theme, themeName, themeBackgroundClass, timeRemainingSeconds });

  return (
    <div
      className={cn(
        'fixed inset-0 z-[200] flex flex-col items-center justify-center p-8',
        'bg-yellow-400 text-black' // Hardcoded bright background and text for debugging
      )}
      data-testid="immersive-view"
    >
      <h1 className="text-6xl font-bold">IMMERSIVE VIEW ACTIVE</h1>
      <p className="text-2xl mt-4">If you see this, the component is rendering.</p>
      <p className="text-xl mt-2">Theme: {themeName || 'None'}</p>
      <p className="text-xl mt-2">BG Class: {themeBackgroundClass || 'None'}</p>
       <button
        onClick={onExit}
        className="mt-10 p-4 bg-red-500 text-white rounded-lg text-2xl"
      >
        DEBUG EXIT
      </button>
    </div>
  );
}
