
import type React from 'react';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

interface ProgressDisplayProps {
  timeRemainingSeconds: number;
  sessionDurationSeconds: number;
}

export function ProgressDisplay({ timeRemainingSeconds, sessionDurationSeconds }: ProgressDisplayProps): React.JSX.Element {
  const progressPercent = sessionDurationSeconds > 0 
    ? ((sessionDurationSeconds - timeRemainingSeconds) / sessionDurationSeconds) * 100 
    : 0;

  return (
    <div className="w-full px-2">
      <Progress 
        value={Math.max(0, Math.min(100, progressPercent))} 
        className="h-3 bg-primary/10" // Adjusted background for better contrast with fill
        indicatorClassName="progress-fill-animated" // Custom class for animated fill
        aria-label="Session progress"
      />
      <div className="flex justify-between text-xs text-muted-foreground mt-1">
        <span>{Math.floor(progressPercent)}% complete</span>
        <span>Time Remaining: {Math.ceil(timeRemainingSeconds/60)} min</span>
      </div>
    </div>
  );
}
