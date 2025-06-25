
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { AppHeaderContent } from '@/components/focus-flow/AppHeaderContent';
import { useIsMobile } from '@/hooks/use-mobile';
import { ArrowLeft, Gamepad2Icon, BrainCircuitIcon } from 'lucide-react';
import Link from 'next/link';
import type React from 'react';
import { cn } from '@/lib/utils';

const games = [
    {
        slug: 'speed-math',
        title: 'Speed Math Challenge',
        description: 'Test your arithmetic agility against the clock. Solve increasingly complex problems and climb the levels.',
        icon: BrainCircuitIcon,
        category: 'Calculation'
    }
];

export default function GamesClient() {
  const isMobile = useIsMobile();
  const stickyHeaderFooterClass = "sticky z-[51] backdrop-blur-sm bg-background-deep-space-end/50";

  return (
    <div className="min-h-screen w-screen flex flex-col selection:bg-primary/30 selection:text-primary">
      <Card className="flex-grow flex flex-col holographic-panel-shadow bg-card/80 backdrop-blur-xl">
        <CardHeader
          className={cn(
            "flex flex-row justify-between items-center p-3 border-b border-primary/20 flex-shrink-0",
            !isMobile && `${stickyHeaderFooterClass} top-0`
          )}
        >
          <CardTitle asChild className="text-2xl sm:text-3xl font-black tracking-wider text-gradient-cyberpunk">
            <Link href="/">FocusFlow</Link>
          </CardTitle>
          <AppHeaderContent isMobile={isMobile} />
        </CardHeader>
        
        <CardContent className="p-4 sm:p-6 flex-grow overflow-y-auto">
          <div className="mb-6 text-center">
            <h2 className="text-3xl font-black tracking-wider text-gradient-cyberpunk flex items-center justify-center">
                <Gamepad2Icon className="mr-3 h-8 w-8" />
                Mind Arena
            </h2>
            <p className="text-foreground/80 pt-1 text-sm sm:text-base">
              Sharpen your cognitive skills with our collection of brain-boosting games.
            </p>
          </div>
          <div className="grid gap-4 sm:gap-6 md:grid-cols-1 lg:grid-cols-2">
            {games.map((game) => {
              const IconComponent = game.icon;
              return (
                <Link key={game.slug} href={`/games/${game.slug}`} passHref legacyBehavior>
                  <Card
                    className="group cursor-pointer transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-1 bg-card/60 backdrop-blur-sm border-primary/20 hover:border-primary/40 flex flex-col"
                  >
                    <CardHeader className="pb-3 sm:pb-4">
                      <div className="flex items-start justify-between mb-2 sm:mb-3">
                        <div className="flex items-center space-x-2 sm:space-x-3">
                          <div className="p-1.5 sm:p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                            <IconComponent className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                          </div>
                          <span className="px-2 sm:px-2.5 py-1 bg-accent/10 text-accent text-xs rounded-full group-hover:bg-accent/20 transition-colors">
                            {game.category}
                          </span>
                        </div>
                      </div>
                      <CardTitle className="text-lg sm:text-xl font-bold group-hover:text-primary transition-colors duration-300">
                        {game.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-0 flex-grow">
                      <CardDescription className="text-sm text-foreground/70 leading-relaxed line-clamp-3">
                        {game.description}
                      </CardDescription>
                    </CardContent>
                    <CardFooter className="pt-2 pb-3 sm:pb-4">
                      <div
                        className="w-full justify-start p-0 h-auto text-primary hover:text-primary group-hover:translate-x-1 transition-transform duration-300 flex items-center text-sm"
                      >
                        Play Game
                        <ArrowLeft className="ml-1.5 sm:ml-2 h-3 w-3 sm:h-4 sm:w-4 rotate-180 transition-transform group-hover:translate-x-0.5" />
                      </div>
                    </CardFooter>
                  </Card>
                </Link>
              );
            })}
          </div>
        </CardContent>
        
        <CardFooter
          className={cn(
            "border-t border-primary/20 pt-4 flex justify-center flex-shrink-0",
            !isMobile && `${stickyHeaderFooterClass} bottom-0`
          )}
        >
          <Button asChild variant="outline" className="btn-neural-reset border-primary/40 hover:bg-primary/10 hover:text-primary">
            <Link href="/">
                <ArrowLeft className="mr-2 h-5 w-5" />
                Return to FocusFlow
            </Link>
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
