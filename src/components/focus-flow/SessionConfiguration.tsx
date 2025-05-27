
import type React from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MinusIcon, PlusIcon, ClockIcon } from 'lucide-react';

interface SessionConfigurationProps {
  sessionDurationMinutes: number;
  onDurationChange: (duration: number) => void;
  disabled: boolean;
}

export function SessionConfiguration({ 
  sessionDurationMinutes, 
  onDurationChange, 
  disabled 
}: SessionConfigurationProps): React.JSX.Element {

  const handleIncrement = () => {
    onDurationChange(Math.min(sessionDurationMinutes + 5, 300)); // Max 300 minutes
  };

  const handleDecrement = () => {
    onDurationChange(Math.max(sessionDurationMinutes - 5, 5)); // Min 5 minutes
  };

  const handleDurationInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(event.target.value, 10);
    if (!isNaN(value) && value >= 1 && value <= 999) { // Allow 1-999
      onDurationChange(value);
    } else if (event.target.value === "") {
      // Allow clearing the input, default to a sensible minimum like 1 or 5 if needed,
      // or let onDurationChange handle invalid states if it's robust.
      // For now, we'll assume onDurationChange handles it or the input field's native min/max handles it.
      // If we want to force a value on empty, we can do: onDurationChange(1);
    }
  };
  
  return (
    <Card className="border-none shadow-none bg-transparent">
      <CardHeader className="pb-4">
        <CardTitle className="text-xl text-primary">Session Settings</CardTitle>
        <CardDescription className="text-foreground/80">
          Configure your core focus parameters.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        <div className="space-y-3">
          <Label htmlFor="session-duration" className="text-base flex items-center text-primary">
            <ClockIcon className="mr-2 h-5 w-5" />
            Focus Duration (minutes)
          </Label>
          <div className="flex items-center space-x-2 max-w-xs">
            <Button
              variant="outline"
              size="icon"
              onClick={handleDecrement}
              disabled={disabled || sessionDurationMinutes <= 5}
              className="text-primary border-primary/40 hover:bg-primary/10 active:bg-primary/20 h-10 w-10"
              aria-label="Decrease duration by 5 minutes"
            >
              <MinusIcon className="h-5 w-5" />
            </Button>
            <Input
              id="session-duration"
              type="number"
              value={sessionDurationMinutes}
              onChange={handleDurationInputChange}
              min="1"
              max="999" // Reasonable upper limit
              className="text-base h-10 text-center appearance-none [-moz-appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
              disabled={disabled}
              aria-describedby="session-duration-description"
            />
            <Button
              variant="outline"
              size="icon"
              onClick={handleIncrement}
              disabled={disabled || sessionDurationMinutes >= 300}
              className="text-primary border-primary/40 hover:bg-primary/10 active:bg-primary/20 h-10 w-10"
              aria-label="Increase duration by 5 minutes"
            >
              <PlusIcon className="h-5 w-5" />
            </Button>
          </div>
          <p id="session-duration-description" className="text-sm text-muted-foreground pt-1">
            Set how long each focus session will last. Current: {sessionDurationMinutes} minutes.
          </p>
        </div>
        
        {/* Placeholder for future settings if any */}
        {/* 
        <div className="space-y-3">
          <Label htmlFor="another-setting" className="text-base flex items-center text-primary">
            Another Setting
          </Label>
          <Input id="another-setting" placeholder="Future setting..." className="text-base" disabled={disabled} />
           <p className="text-sm text-muted-foreground pt-1">
            Description for another setting.
          </p>
        </div>
        */}

      </CardContent>
    </Card>
  );
}
