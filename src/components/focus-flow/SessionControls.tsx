
import type React from 'react';
import { Button } from '@/components/ui/button';
import { PlayIcon, RotateCcwIcon, CheckCircleIcon, LoaderIcon } from 'lucide-react';

interface SessionControlsProps {
  isSessionPrimed: boolean; // User has clicked "Start", session is ready to run if conditions met
  isActive: boolean; // Timer is actually running
  onStartSession: () => void;
  onReset: () => void;
}

export function SessionControls({ isSessionPrimed, isActive, onStartSession, onReset }: SessionControlsProps): React.JSX.Element {
  
  const getButtonText = () => {
    if (!isSessionPrimed) return "Start Session";
    if (isActive) return "Session Active";
    return "Primed (Needs Fullscreen)"; // Or a more specific message like "Resume (Enter Fullscreen)"
  };

  const getButtonIcon = () => {
    if (!isSessionPrimed) return <PlayIcon className="mr-2 h-5 w-5" />;
    if (isActive) return <CheckCircleIcon className="mr-2 h-5 w-5 text-green-500" />;
    return <LoaderIcon className="mr-2 h-5 w-5 animate-spin" />; // Indicates waiting for conditions
  };
  
  return (
    <div className="flex justify-center space-x-4 py-4">
      <Button
        onClick={onStartSession}
        size="lg"
        className="w-48 text-lg" 
        // Disable if session is primed AND active (already running)
        // Or if session is primed but not active (waiting for fullscreen, user shouldn't re-click start)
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
        className="w-36 text-lg"
        aria-label="Reset session" 
        // Reset is always enabled as per previous requirements.
        // Logic to handle reset during active session is in FocusFlowApp.
      >
        <RotateCcwIcon className="mr-2 h-5 w-5" />
        Reset
      </Button>
    </div>
  );
}
