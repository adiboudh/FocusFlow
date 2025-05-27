
import type React from 'react';
import { cn } from '@/lib/utils';

interface TimerDisplayProps {
  timeRemainingSeconds: number;
}

const formatTime = (totalSeconds: number): string => {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
};

export function TimerDisplay({ timeRemainingSeconds }: TimerDisplayProps): React.JSX.Element {
  return (
    <div className={cn(
        "text-center relative overflow-hidden py-2",
      )}
    >
      <p className="text-7xl font-mono font-bold text-gradient-cyberpunk tabular-nums timer-scan-effect">
        {formatTime(timeRemainingSeconds)}
      </p>
    </div>
  );
}
