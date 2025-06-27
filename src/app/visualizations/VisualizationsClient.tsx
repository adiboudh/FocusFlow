
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AppHeaderContent } from '@/components/focus-flow/AppHeaderContent';
import { useIsMobile } from '@/hooks/use-mobile';
import { ArrowLeft, ViewIcon, AtomIcon, SunIcon, WavesIcon } from 'lucide-react';
import Link from 'next/link';
import type React from 'react';
import { cn } from '@/lib/utils';

const visualizations = [
    {
        slug: 'zen-garden',
        title: 'Zen Garden',
        description: 'A calming, interactive 3D space. Rake virtual sand and find your center during a study break. A peaceful retreat for a focused mind.',
        icon: WavesIcon,
        category: 'Relaxation'
    },
    {
        slug: 'solar-system',
        title: 'Solar System Voyage',
        description: 'Explore a miniature 3D model of our solar system. A perfect educational break to inspire wonder and curiosity.',
        icon: SunIcon,
        category: 'Exploration'
    },
    {
        slug: 'data-stream',
        title: 'Data Stream Nexus',
        description: 'Immerse yourself in a futuristic, hacker-style data visualization. An intense, motivating environment for deep focus sessions.',
        icon: AtomIcon,
        category: 'Immersion'
    }
];

export default function VisualizationsClient() {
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
                <ViewIcon className="mr-3 h-8 w-8" />
                Interactive Visualizations
            </h2>
            <p className="text-foreground/80 pt-1 text-sm sm:text-base">
              Engaging experiences designed for focus, relaxation, and inspiration.
            </p>
          </div>
          <div className="grid gap-4 sm:gap-6 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3">
            {visualizations.map((vis) => {
              const IconComponent = vis.icon;
              return (
                <Link key={vis.slug} href={`/visualizations/${vis.slug}`} passHref legacyBehavior>
                  <Card
                    className="group cursor-pointer transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-1 bg-card/60 backdrop-blur-sm border-primary/20 hover:border-primary/40 flex flex-col h-full"
                  >
                    <CardHeader className="pb-3 sm:pb-4">
                      <div className="flex items-start justify-between mb-2 sm:mb-3">
                        <div className="flex items-center space-x-2 sm:space-x-3">
                          <div className="p-1.5 sm:p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                            <IconComponent className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                          </div>
                          <span className="px-2 sm:px-2.5 py-1 bg-accent/10 text-accent text-xs rounded-full group-hover:bg-accent/20 transition-colors">
                            {vis.category}
                          </span>
                        </div>
                      </div>
                      <CardTitle className="text-lg sm:text-xl font-bold group-hover:text-primary transition-colors duration-300">
                        {vis.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-0 flex-grow">
                      <CardDescription className="text-sm text-foreground/70 leading-relaxed line-clamp-3">
                        {vis.description}
                      </CardDescription>
                       <div
                        className="mt-4 w-full justify-start p-0 h-auto text-primary hover:text-primary group-hover:translate-x-1 transition-transform duration-300 flex items-center text-sm font-semibold"
                      >
                        Launch Experience
                        <ArrowLeft className="ml-1.5 sm:ml-2 h-3 w-3 sm:h-4 sm:w-4 rotate-180 transition-transform group-hover:translate-x-0.5" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
