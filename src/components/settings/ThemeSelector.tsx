
'use client';

import React from 'react';
import { useTheme, type Theme } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MoonIcon, SunIcon, SparklesIcon, PaletteIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

const themeIcons: Record<Theme, React.ElementType> = {
  'theme-default': SparklesIcon,
  'theme-day': SunIcon, // Added SunIcon for Day theme
  'theme-night': MoonIcon,
};

export function ThemeSelector(): React.JSX.Element {
  const { theme, setTheme, availableThemes } = useTheme();

  return (
    <Card className="border-none shadow-none bg-transparent mt-8">
      <CardHeader className="pb-4">
        <CardTitle className="text-xl text-primary flex items-center">
          <PaletteIcon className="mr-2 h-5 w-5" />
          Interface Theme
        </CardTitle>
        <CardDescription className="text-foreground/80">
          Personalize your FocusFlow visual experience.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {availableThemes.map((themeOption) => { // Removed filter, show all available themes
            const Icon = themeIcons[themeOption.id];
            const isActive = theme === themeOption.id;
            return (
              <Button
                key={themeOption.id}
                variant={isActive ? 'default' : 'outline'}
                onClick={() => setTheme(themeOption.id)}
                className={cn(
                  "flex flex-col items-center justify-center h-24 sm:h-28 text-sm p-3 transition-all duration-200 ease-in-out transform hover:scale-105",
                  isActive ? 'btn-light-sweep shadow-lg shadow-primary/30' : 'border-primary/40 hover:bg-primary/10 hover:text-primary active:bg-primary/20',
                  themeOption.id === 'theme-night' && isActive && 'bg-indigo-700 hover:bg-indigo-800 text-white', // Special style for active night theme
                  themeOption.id === 'theme-day' && isActive && 'bg-sky-500 hover:bg-sky-600 text-white' // Example style for active day theme
                )}
                aria-pressed={isActive}
                aria-label={`Select ${themeOption.name} theme`}
              >
                <Icon className={cn("h-7 w-7 mb-1.5", isActive ? 'text-white' : 'text-primary')} />
                <span className={cn(isActive ? 'text-white' : 'text-foreground')}>{themeOption.name}</span>
              </Button>
            );
          })}
        </div>
        <p className="text-xs text-muted-foreground mt-3 text-center">
          Current theme: <span className="font-semibold text-primary">{availableThemes.find(t => t.id === theme)?.name || 'Unknown'}</span>
        </p>
      </CardContent>
    </Card>
  );
}
