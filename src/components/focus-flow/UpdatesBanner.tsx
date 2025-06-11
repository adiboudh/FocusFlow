
'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { XIcon, SparklesIcon, ListChecksIcon, MegaphoneIcon, ChevronRightIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface UpdatesBannerProps {
  todaysUpdates: string[];
  upcomingFeatures: string[];
  onClose: () => void;
}

export function UpdatesBanner({ todaysUpdates, upcomingFeatures, onClose }: UpdatesBannerProps) {
  return (
    <div className="relative p-3 sm:p-4 border-b border-primary/20 bg-card/50 backdrop-blur-md shadow-md mb-0">
      <Button
        variant="ghost"
        size="icon"
        onClick={onClose}
        className="absolute top-2 right-2 sm:top-3 sm:right-3 h-7 w-7 sm:h-8 sm:w-8 text-muted-foreground hover:text-primary hover:bg-primary/10 z-10"
        aria-label="Close updates banner"
      >
        <XIcon className="h-4 w-4 sm:h-5 sm:w-5" />
      </Button>

      <div className="text-center mb-3 sm:mb-4">
        <h2 className="text-lg sm:text-xl font-bold text-gradient-cyberpunk flex items-center justify-center">
          <MegaphoneIcon className="h-5 w-5 sm:h-6 sm:w-6 mr-2 text-primary" />
          FocusFlow Dev Feed
        </h2>
        <p className="text-xs sm:text-sm text-foreground/80 mt-1">
          FocusFlow is evolving daily! Expect new empowering features regularly to supercharge your concentration. Your focus is our mission!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
        <Card className="bg-primary/5 border-primary/20 shadow-sm">
          <CardHeader className="pb-2 pt-3 px-3 sm:pt-4 sm:px-4">
            <CardTitle className="text-base sm:text-lg font-semibold text-primary flex items-center">
              <SparklesIcon className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
              Today's Enhancements
            </CardTitle>
          </CardHeader>
          <CardContent className="px-3 pb-3 sm:px-4 sm:pb-4 text-xs sm:text-sm">
            {todaysUpdates.length > 0 ? (
              <ul className="space-y-1.5 list-none pl-0">
                {todaysUpdates.map((update, index) => (
                  <li key={`today-${index}`} className="flex items-start">
                    <ChevronRightIcon className="h-3 w-3 sm:h-4 sm:w-4 mr-1.5 mt-0.5 text-accent flex-shrink-0" />
                    <span className="text-foreground/90">{update}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-muted-foreground">Fresh updates cooking!</p>
            )}
          </CardContent>
        </Card>

        <Card className="bg-accent/5 border-accent/20 shadow-sm">
          <CardHeader className="pb-2 pt-3 px-3 sm:pt-4 sm:px-4">
            <CardTitle className="text-base sm:text-lg font-semibold text-accent flex items-center">
              <ListChecksIcon className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
              Coming Soon
            </CardTitle>
          </CardHeader>
          <CardContent className="px-3 pb-3 sm:px-4 sm:pb-4 text-xs sm:text-sm">
            {upcomingFeatures.length > 0 ? (
              <ul className="space-y-1.5 list-none pl-0">
                {upcomingFeatures.map((feature, index) => (
                  <li key={`upcoming-${index}`} className="flex items-start">
                    <ChevronRightIcon className="h-3 w-3 sm:h-4 sm:w-4 mr-1.5 mt-0.5 text-primary flex-shrink-0" />
                     <span className="text-foreground/90">{feature}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-muted-foreground">Planning next wave of features!</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
