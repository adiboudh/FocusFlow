// This is intended to be a Server Component.
// Do NOT add 'use client'; to this file if you want generateMetadata to work.

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeftIcon, LibraryIcon } from 'lucide-react';
import Link from 'next/link';
import type { Metadata } from 'next';

// Static metadata export
export const metadata: Metadata = {
  title: "Study Materials & Exam Prep Resources | AchieveWithFocus.com",
  description: "Access curated study materials and exam preparation resources for JEE, NEET, UPSC, SAT, ACT, A-Levels, and other competitive exams. Boost your learning with FocusFlow! Content coming soon.",
  keywords: "study material, exam preparation, JEE notes, NEET resources, SAT prep, ACT study guides, UPSC materials, A-Levels revision, competitive exam tips, student resources, FocusFlow study aids, how to avoid distractions while studying, best productivity apps for students, study schedule for competitive exams, mindfulness for exam stress relief, last-minute exam preparation tips"
};

export default function StudyMaterialPage() {
  return (
    <div className="min-h-screen w-screen flex flex-col selection:bg-primary/30 selection:text-primary">
      <Card className="flex-grow flex flex-col holographic-panel-shadow bg-card/80 backdrop-blur-xl">
        <CardHeader className="border-b border-primary/20 pb-4">
          <div className="flex items-center justify-between">
            <CardTitle asChild>
              <h1 className="text-3xl font-black tracking-wider text-gradient-cyberpunk flex items-center">
                <LibraryIcon className="mr-3 h-8 w-8" />
                Study Material Hub
              </h1>
            </CardTitle>
            <Button asChild variant="ghost" size="icon" className="text-primary hover:bg-primary/10">
              <Link href="/">
                <ArrowLeftIcon className="h-6 w-6" />
                <span className="sr-only">Back to FocusFlow</span>
              </Link>
            </Button>
          </div>
          <CardDescription className="text-foreground/80 pt-1">
            Curated resources and materials to aid your learning and focus sessions. Content coming soon!
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6 flex-grow flex flex-col items-center justify-center text-center">
          <LibraryIcon className="w-24 h-24 text-primary/30 mb-6" />
          <h2 className="text-2xl font-semibold text-foreground/90 mb-3">Resource Assimilation Pending</h2>
          <p className="text-lg text-muted-foreground max-w-md">
            Our knowledge compilers are curating vital study materials. This data nexus will be online shortly. Maintain optimal cognitive state!
          </p>
        </CardContent>
        <CardFooter className="border-t border-primary/20 pt-4 flex justify-center flex-shrink-0">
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
