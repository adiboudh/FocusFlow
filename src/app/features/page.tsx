
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeftIcon, BotIcon, CheckCircleIcon, ImageIcon, InfoIcon, ListChecksIcon, MaximizeIcon, MilestoneIcon, MonitorPlayIcon, FileTextIcon, SparklesIcon, VenetianMaskIcon, VideoIcon } from 'lucide-react';
import Link from 'next/link';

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

export default function FeaturesPage() {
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
      description: 'Load and view your study materials or work documents directly within the app. Includes its own fullscreen mode for PDFs.',
    },
    {
      icon: VideoIcon, // Replaced YoutubeIcon as it's not in lucide-react
      title: 'Integrated YouTube Player',
      description: 'Watch videos (e.g., study music, tutorials) without needing to switch tabs and risk distraction.',
    },
    {
      icon: VenetianMaskIcon,
      title: 'Immersive Visual Themes',
      description: 'Select from various visual themes (e.g., "Solar System Voyage," "Zen Garden") for a more engaging full-page focus environment, complete with a timer overlay.',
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
      icon: MilestoneIcon, // Using MilestoneIcon as a metaphor for "PDF/Notes based quiz"
      title: 'PDF & Notes-Based Quiz Generator',
      description: 'Generate comprehension quizzes (MCQ format, logical questions) by uploading a PDF (text extracted via Google Cloud Vision API) or pasting your notes.',
    },
    {
      icon: CheckCircleIcon, // Generic icon for UI/UX
      title: 'Futuristic 22nd-Century UI/UX',
      description: 'Experience a sleek, dark interface with cyberpunk-inspired aesthetics, Orbitron font, and engaging animations.',
    },
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 sm:p-8 selection:bg-primary/30 selection:text-primary">
      <Card className="w-full max-w-3xl holographic-panel-shadow bg-card/80 backdrop-blur-xl">
        <CardHeader className="border-b border-primary/20 pb-4">
          <div className="flex items-center justify-between">
            <CardTitle className="text-3xl font-black tracking-wider text-gradient-cyberpunk flex items-center">
              <InfoIcon className="mr-3 h-8 w-8" />
              FocusFlow Features
            </CardTitle>
            <Button asChild variant="ghost" size="icon" className="text-primary hover:bg-primary/10">
              <Link href="/">
                <ArrowLeftIcon className="h-6 w-6" />
                <span className="sr-only">Back to FocusFlow</span>
              </Link>
            </Button>
          </div>
          <CardDescription className="text-foreground/80 pt-1">
            Discover the powerful tools designed to enhance your productivity and maintain deep focus.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6 max-h-[70vh] overflow-y-auto">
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
