
import type React from 'react';
import { Button } from '@/components/ui/button';
import { PlayIcon, RotateCcwIcon, CheckCircleIcon, LoaderIcon, PauseIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SessionControlsProps {
  isSessionPrimed: boolean; 
  isActive: boolean; 
  isPaused: boolean; // Added isPaused
  isThemeSelected: boolean; 
  onStartSession: () => void;
  onReset: () => void;
}

export function SessionControls({ 
  isSessionPrimed, 
  isActive, 
  isPaused, // Use isPaused
  isThemeSelected, 
  onStartSession, 
  onReset 
}: SessionControlsProps): React.JSX.Element {
  
  const getButtonText = () => {
    if (!isSessionPrimed) return "Activate Session";
    if (!isThemeSelected) return "Select Environment"; 
    if (isActive && !isPaused) return "Session Active";
    if (isActive && isPaused) return "Session Paused"; // Or "Resume Session" if you add resume functionality
    return "Priming System..."; // Theme selected, waiting for fullscreen/tab active
  };

  const getButtonIcon = () => {
    if (!isSessionPrimed) return <PlayIcon className="mr-2 h-5 w-5" />;
    if (!isThemeSelected) return <LoaderIcon className="mr-2 h-5 w-5 animate-spin" />;
    if (isActive && !isPaused) return <CheckCircleIcon className="mr-2 h-5 w-5 text-green-400" />;
    if (isActive && isPaused) return <PauseIcon className="mr-2 h-5 w-5" />;
    return <LoaderIcon className="mr-2 h-5 w-5 animate-spin" />; 
  };
  
  return (
    <div className="flex flex-col sm:flex-row justify-center items-center space-y-3 sm:space-y-0 sm:space-x-4 py-4">
      <Button
        onClick={onStartSession}
        size="lg"
        className={cn(
          "w-56 text-lg btn-light-sweep", 
          !isSessionPrimed && "hover:shadow-primary/50"
        )}
        disabled={isSessionPrimed} 
        aria-label={getButtonText()}
      >
        {getButtonIcon()}
        {getButtonText()}
      </Button>
      <Button
        onClick={onReset}
        variant="outline"
        size="lg"
        className="w-56 sm:w-48 text-lg btn-neural-reset border-primary/40 hover:bg-primary/10 hover:text-primary"
        aria-label="Neural Reset" 
      >
        <RotateCcwIcon className="mr-2 h-5 w-5" />
        Neural Reset
      </Button>
    </div>
  );
}
