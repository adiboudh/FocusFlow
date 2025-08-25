
import type React from 'react';
import { Button } from '@/components/ui/button';
import { PlayIcon, RotateCcwIcon, CheckCircleIcon, SettingsIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { InlineTimerEditor } from './InlineTimerEditor';

interface SessionControlsProps {
  isSessionPrimed: boolean; 
  isActive: boolean; 
  isPaused: boolean;
  onPrimeSession: () => void;
  onStartSession: () => void;
  onReset: () => void;
  sessionDurationMinutes: number;
  onDurationChange: (newDuration: number) => void;
}

export function SessionControls({ 
  isSessionPrimed, 
  isActive, 
  isPaused,
  onPrimeSession,
  onStartSession, 
  onReset,
  sessionDurationMinutes,
  onDurationChange
}: SessionControlsProps): React.JSX.Element {
  
  if (!isSessionPrimed) {
    return (
      <div className="flex flex-col sm:flex-row justify-center items-center space-y-3 sm:space-y-0 sm:space-x-4 py-4">
        <Button onClick={onPrimeSession} size="lg" className="w-56 text-lg btn-light-sweep">
          <PlayIcon className="mr-2 h-5 w-5" />
          Activate Session
        </Button>
      </div>
    );
  }

  // Session is Primed
  return (
    <div className="flex flex-col sm:flex-row justify-center items-center space-y-3 sm:space-y-0 sm:space-x-4 py-4">
      {!isActive && isPaused && (
        <InlineTimerEditor 
          sessionDurationMinutes={sessionDurationMinutes}
          onDurationChange={onDurationChange}
        />
      )}

      <Button
        onClick={onStartSession}
        size="lg"
        className={cn(
          "w-56 text-lg btn-light-sweep", 
          isActive && !isPaused && "opacity-70 cursor-not-allowed" 
        )}
        disabled={isActive && !isPaused} 
        aria-label={isActive ? "Session Active" : "Start Focus"}
      >
        {isActive && !isPaused ? <CheckCircleIcon className="mr-2 h-5 w-5 text-green-400" /> : <PlayIcon className="mr-2 h-5 w-5" />}
        {isActive && !isPaused ? "Session Active" : (isPaused ? "Resume Focus" : "Start Focus")}
      </Button>
      <Button
        onClick={onReset}
        variant="outline"
        size="lg"
        className="w-56 sm:w-48 text-lg btn-neural-reset border-primary/40 hover:bg-primary/10 hover:text-primary"
        aria-label="Reset Timer" 
      >
        <RotateCcwIcon className="mr-2 h-5 w-5" />
        Reset Timer
      </Button>
    </div>
  );
}

    