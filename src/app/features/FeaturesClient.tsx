
'use client';

import React, { useState } from 'react'; // Added useState
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { AppHeaderContent } from '@/components/focus-flow/AppHeaderContent';
import { useIsMobile } from '@/hooks/use-mobile';
import { UpdatesBanner } from '@/components/focus-flow/UpdatesBanner'; // Import UpdatesBanner
import { ArrowLeftIcon, InfoIcon, SparklesIcon, MaximizeIcon, MonitorPlayIcon, BotIcon, FileTextIcon, VideoIcon, VenetianMaskIcon, ImageIcon, ListChecksIcon, MilestoneIcon, CheckCircleIcon } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

interface FeatureItemProps {
  icon: React.ElementType;
  title: string;
  description: string;
}

const FeatureItem: React.FC<FeatureItemProps> = ({ icon: Icon, title, description }) => (
  <li className="flex items-start space-x-3 py-3">
    <div className="flex-shrink-0 mt-1">
      <Icon className="h-6 w-6 text-primary" />
    </div>
    <div>
      <h3 className="text-lg font-semibold text-foreground">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  </li>
);

export default function FeaturesClient() {
  const isMobile = useIsMobile();
  const [showUpdatesBanner, setShowUpdatesBanner] = useState(true); // State for banner visibility

  const todaysUpdatesList = ["Interface themes (Default, Day, Night) implemented and selectable in settings."];
  const upcomingFeaturesList = [
    "Exam-Specific Quizzes (UPSC, NEET, JEE) with Live Events & Leaderboards",
    "AI-Powered YouTube Video Summarizer & Notes Maker",
    "AI Study Stream: Live Cam Analysis for Focus Enhancement",
    "Collaborative Group Focus Sessions with Screen Sharing",
    "Interactive Mind Mapping Tool with PDF Integration",
    "Personalized Focus Analytics & Progress Tracking",
    "Integrated To-Do List & Task Management"
  ];

  const features: FeatureItemProps[] = [
    {
      icon: MaximizeIcon,
      title: 'Immersive Fullscreen Mode',
      description: 'Core focus timer operates primarily in fullscreen, automatically pausing if exited, to minimize external distractions.',
    },
    {
      icon: MonitorPlayIcon,
      title: 'Strict Tab Activity Monitoring',
      description: 'Session enforces focus by limiting tab switches (max 3) and time away (max 2 mins per switch), resetting if rules are broken.',
    },
    {
      icon: SparklesIcon,
      title: 'Motivational Prompts',
      description: 'Receive regular inspiring quotes from a built-in list to keep your spirits high during your session.',
    },
    {
      icon: BotIcon,
      title: 'Gemini-Powered Focus Assistant',
      description: 'Integrated chat support to ask questions and get quick help from Gemini AI during your active focus session.',
    },
    {
      icon: FileTextIcon,
      title: 'Integrated PDF Viewer',
      description: 'Load and view your study materials or work documents directly within the app. Includes its own internal fullscreen mode for PDFs.',
    },
    {
      icon: VideoIcon, 
      title: 'Integrated YouTube Player',
      description: 'Watch videos (e.g., study music, tutorials) without needing to switch tabs and risk distraction.',
    },
    {
      icon: VenetianMaskIcon,
      title: 'Immersive Visual Themes',
      description: 'Select from various visual themes (e.g., "T:0 Majestic Crane") or upload your own image for a more engaging full-page focus environment, complete with a timer overlay.',
    },
    {
      icon: ImageIcon,
      title: 'Custom Image Themes',
      description: 'Upload your own image to personalize your full-page immersive focus background.',
    },
    {
      icon: ListChecksIcon,
      title: 'Post-Session Topic Quiz',
      description: 'Optionally, after your session, generate a 5-question quiz based on the topic you worked on to reinforce learning and recall.',
    },
    {
      icon: MilestoneIcon,
      title: 'PDF & Notes-Based Quiz Generator',
      description: 'Generate comprehension quizzes (MCQ format, logical questions) by uploading a PDF (text extracted via Google Cloud Vision API).',
    },
    {
      icon: CheckCircleIcon,
      title: 'Futuristic 22nd-Century UI/UX',
      description: 'Experience a sleek, dark interface with cyberpunk-inspired aesthetics, Roboto Slab font, and engaging animations.',
    },
  ];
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
        
        <CardContent className="p-4 sm:p-6 flex-grow overflow-y-auto">
          {showUpdatesBanner && (
            <div className="mb-4 sm:mb-6"> {/* Added margin bottom for spacing */}
              <UpdatesBanner
                todaysUpdates={todaysUpdatesList}
                upcomingFeatures={upcomingFeaturesList}
                onClose={() => setShowUpdatesBanner(false)}
              />
            </div>
          )}
          <div className="mb-6 text-center">
            <h2 className="text-3xl font-black tracking-wider text-gradient-cyberpunk flex items-center justify-center">
                <InfoIcon className="mr-3 h-8 w-8" />
                FocusFlow Features
            </h2>
            <p className="text-foreground/80 pt-1 text-sm sm:text-base">
              Discover the powerful tools designed to enhance your productivity and maintain deep focus.
            </p>
          </div>
          <ul className="divide-y divide-border">
            {features.map((feature) => (
              <FeatureItem
                key={feature.title}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            ))}
          </ul>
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
