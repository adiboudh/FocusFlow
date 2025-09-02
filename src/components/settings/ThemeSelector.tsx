
'use client';

import React from 'react';
import { useTheme, type Theme } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MoonIcon, SunIcon, SparklesIcon, PaletteIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

const themeIcons: Record<Theme, React.ElementType> = {
  'theme-default': SparklesIcon,
  'theme-day': SunIcon,
  'theme-night': MoonIcon,
};

export function ThemeSelector(): React.JSX.Element {
  const { theme, setTheme, availableThemes } = useTheme();

  return (
    <div className="w-full">
        <p className="text-sm font-medium text-muted-foreground mb-2 text-center sm:text-left">Interface Theme</p>
        <div className="grid grid-cols-3 gap-2">
          {availableThemes.map((themeOption) => {
            const Icon = themeIcons[themeOption.id];
            const isActive = theme === themeOption.id;
            return (
              <Button
                key={themeOption.id}
                variant={isActive ? 'default' : 'outline'}
                onClick={() => setTheme(themeOption.id)}
                className={cn(
                  "flex flex-col items-center justify-center h-16 text-xs p-2 transition-all duration-200 ease-in-out transform hover:scale-105",
                  isActive ? 'btn-light-sweep shadow-lg shadow-primary/30' : 'border-primary/40 hover:bg-primary/10 hover:text-primary active:bg-primary/20',
                )}
                aria-pressed={isActive}
                aria-label={`Select ${themeOption.name} theme`}
              >
                <Icon className={cn("h-5 w-5 mb-1", isActive ? 'text-primary-foreground' : 'text-primary')} />
                <span className={cn(isActive ? 'text-primary-foreground' : 'text-foreground')}>{themeOption.name}</span>
              </Button>
            );
          })}
        </div>
    </div>
  );
}
