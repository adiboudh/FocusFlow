
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeftIcon, LibraryIcon } from 'lucide-react';
import Link from 'next/link';

export default function StudyMaterialPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 sm:p-8 selection:bg-primary/30 selection:text-primary">
      <Card className="w-full max-w-3xl holographic-panel-shadow bg-card/80 backdrop-blur-xl">
        <CardHeader className="border-b border-primary/20 pb-4">
          <div className="flex items-center justify-between">
            <CardTitle className="text-3xl font-black tracking-wider text-gradient-cyberpunk flex items-center">
              <LibraryIcon className="mr-3 h-8 w-8" />
              Study Material Hub
            </CardTitle>
            <Button asChild variant="ghost" size="icon" className="text-primary hover:bg-primary/10">
              <Link href="/">
                <ArrowLeftIcon className="h-6 w-6" />
                <span className="sr-only">Back to FocusFlow</span>
              </Link>
            </Button>
          </div>
          <CardDescription className="text-foreground/80 pt-1">
            Curated resources and materials to aid your learning and focus sessions. Coming Soon!
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6 text-center">
          <p className="text-lg text-muted-foreground">
            Our study material hub is currently under construction. Check back soon!
          </p>
        </CardContent>
        <CardFooter className="border-t border-primary/20 pt-4 flex justify-center">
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
