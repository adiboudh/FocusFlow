
import type React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { SparklesIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface MotivationalMessageProps {
  message: string | null;
}

export function MotivationalMessage({ message }: MotivationalMessageProps): React.JSX.Element {
  return (
    <Card className={cn(
      "motivational-shimmer min-h-[80px] flex items-center justify-center shadow-inner",
      "bg-gradient-to-br from-accent/10 via-primary/5 to-accent/10" // Themed background
      )}>
      <CardContent className="p-4 text-center text-foreground/90 relative z-[1]"> {/* Ensure text is above shimmer */}
        {!message ? (
          <p>Initialize your session to receive a cognitive boost!</p>
        ) : (
          <>
            <SparklesIcon className="h-5 w-5 inline-block mr-2 mb-1 text-primary" />
            <p className="italic">"{message}"</p>
          </>
        )}
      </CardContent>
    </Card>
  );
}

    