// This is intended to be a Server Component.
// Do NOT add 'use client'; to this file if you want generateMetadata to work.

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeftIcon, BookOpenTextIcon } from 'lucide-react';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "FocusFlow Blog: Productivity & Exam Tips | AchieveWithFocus.com",
  description: "Our FocusFlow blog offers productivity strategies, time management tips, and exam focus techniques for students tackling JEE, NEET, UPSC, SAT, ACT, A-Levels, and more. Content coming soon!",
  keywords: "FocusFlow blog, productivity blog, exam tips, study strategies, time management, JEE focus, NEET preparation, UPSC study, SAT hacks, ACT tips, A-Levels revision, student wellness, mindfulness for exams, achievewithfocus.com, how to avoid distractions while studying, best productivity apps for students, study schedule for competitive exams, mindfulness for exam stress relief, last-minute exam preparation tips",
};

export default function BlogsPage() {
  return (
    <div className="min-h-screen w-screen flex flex-col selection:bg-primary/30 selection:text-primary">
      <Card className="flex-grow flex flex-col holographic-panel-shadow bg-card/80 backdrop-blur-xl">
        <CardHeader className="border-b border-primary/20 pb-4">
          <div className="flex items-center justify-between">
            <CardTitle asChild>
              <h1 className="text-3xl font-black tracking-wider text-gradient-cyberpunk flex items-center">
                <BookOpenTextIcon className="mr-3 h-8 w-8" />
                FocusFlow Blogs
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
            Insights and articles to enhance your focus and productivity. Content coming soon!
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6 flex-grow flex flex-col items-center justify-center text-center">
          <BookOpenTextIcon className="w-24 h-24 text-primary/30 mb-6" />
          <h2 className="text-2xl font-semibold text-foreground/90 mb-3">Content Under Construction</h2>
          <p className="text-lg text-muted-foreground max-w-md">
            Our digital scribes are hard at work crafting insightful articles. This neural pathway to knowledge will be active soon. Stay focused!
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
