
import type React from 'react';
import { Button } from '@/components/ui/button';
import { PlayIcon, RotateCcwIcon, CheckCircleIcon, LoaderIcon, PauseIcon, TypeIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SessionControlsProps {
  isSessionPrimed: boolean; 
  showTypingAffirmation: boolean; // New prop
  isActive: boolean; 
  isPaused: boolean;
  onStartSession: () => void;
  onReset: () => void;
}

export function SessionControls({ 
  isSessionPrimed, 
  showTypingAffirmation, // Use this prop
  isActive, 
  isPaused,
  onStartSession, 
  onReset 
}: SessionControlsProps): React.JSX.Element {
  
  const getButtonText = () => {
    if (showTypingAffirmation) return "Awaiting Affirmation...";
    if (!isSessionPrimed) return "Activate Session"; // Before affirmation is complete or session starts
    if (isActive && !isPaused) return "Session Active";
    if (isActive && isPaused) return "Session Paused";
    return "Priming Focus..."; 
  };

  const getButtonIcon = () => {
    if (showTypingAffirmation) return <TypeIcon className="mr-2 h-5 w-5 animate-pulse" />;
    if (!isSessionPrimed) return <PlayIcon className="mr-2 h-5 w-5" />;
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
          (isSessionPrimed || showTypingAffirmation) && "opacity-70 cursor-not-allowed" // Disable if session primed or in affirmation
        )}
        disabled={isSessionPrimed || showTypingAffirmation} // Disable once session is primed or affirmation is showing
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
