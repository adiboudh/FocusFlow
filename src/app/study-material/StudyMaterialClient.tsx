
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { AppHeaderContent } from '@/components/focus-flow/AppHeaderContent'; // Import the new header
import { useIsMobile } from '@/hooks/use-mobile'; // Import useIsMobile
import { ArrowLeftIcon, LibraryIcon } from 'lucide-react';
import Link from 'next/link';
import type React from 'react';
import { cn } from '@/lib/utils';

export default function StudyMaterialClient() {
  const isMobile = useIsMobile();
  const stickyHeaderFooterClass = "sticky z-[51] backdrop-blur-sm bg-background-deep-space-end/50";

  return (
    <div className="min-h-screen w-screen flex flex-col selection:bg-primary/30 selection:text-primary">
      <Card className="flex-grow flex flex-col holographic-panel-shadow bg-card/80 backdrop-blur-xl">
        <CardHeader 
          className={cn(
            "flex flex-row justify-between items-center p-3 border-b border-primary/20 flex-shrink-0",
            !isMobile && `${stickyHeaderFooterClass} top-0` // Sticky only on desktop
          )}
        >
          <CardTitle asChild className="text-2xl sm:text-3xl font-black tracking-wider text-gradient-cyberpunk">
            <Link href="/">FocusFlow</Link>
          </CardTitle>
          <AppHeaderContent isMobile={isMobile} />
        </CardHeader>

        <CardContent className="p-6 flex-grow flex flex-col items-center justify-center text-center">
           <div className="mb-6 text-center">
            <h2 className="text-3xl font-black tracking-wider text-gradient-cyberpunk flex items-center justify-center">
                <LibraryIcon className="mr-3 h-8 w-8" />
                Study Material Hub
            </h2>
            <p className="text-foreground/80 pt-1 text-sm sm:text-base">
                Curated resources and materials to aid your learning and focus sessions. Content coming soon!
            </p>
          </div>
          <LibraryIcon className="w-24 h-24 text-primary/30 mb-6" />
          <h2 className="text-2xl font-semibold text-foreground/90 mb-3">Resource Assimilation Pending</h2>
          <p className="text-lg text-muted-foreground max-w-md">
            Our knowledge compilers are curating vital study materials. This data nexus will be online shortly. Maintain optimal cognitive state!
          </p>
        </CardContent>
        <CardFooter 
          className={cn(
            "border-t border-primary/20 pt-4 flex justify-center flex-shrink-0",
            !isMobile && `${stickyHeaderFooterClass} bottom-0` // Sticky only on desktop
          )}
        >
            <Button asChild variant="outline" className="btn-neural-reset border-primary/40 hover:bg-primary/10 hover:text-primary">
              <Link href="/">
                <ArrowLeftIcon className="mr-2 h-5 w-5" />
                Return to FocusFlow
              </Link>
            </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
