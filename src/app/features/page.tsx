// This is intended to be a Server Component.
// Do NOT add 'use client'; to this file if you want generateMetadata to work.

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeftIcon, BotIcon, CheckCircleIcon, ImageIcon, InfoIcon, ListChecksIcon, MaximizeIcon, MilestoneIcon, MonitorPlayIcon, FileTextIcon, SparklesIcon, VenetianMaskIcon, VideoIcon } from 'lucide-react';
import Link from 'next/link';
import type { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "FocusFlow Features: Timer, PDF Viewer, AI Chat & More | AchieveWithFocus.com",
    description: "Explore FocusFlow's advanced features: distraction-free focus timer, immersive themes, integrated PDF/YouTube viewers, Gemini AI chat, and a powerful quiz generator for enhanced study & productivity. Targetting students in India (JEE, NEET, UPSC), USA (SAT, ACT, GRE), UK (A-Levels, GCSE), Canada (MCAT), and Brazil (ENEM).",
    keywords: "FocusFlow features, productivity tools, focus timer app, AI study assistant, PDF viewer for study, YouTube study tool, immersive study themes, quiz generator, exam preparation app, student productivity, work focus app, achievewithfocus.com, best productivity apps for students, study schedule for competitive exams, mindfulness for exam stress relief, last-minute exam preparation tips, JEE/NEET study focus tips, UPSC productivity strategies, CBSE exam time management, SAT/ACT study hacks, GRE/GMAT focus techniques, College exam productivity, A-Levels study strategies, GCSE revision focus tips, UKCAT exam preparation, MCAT study plan, Canadian university exam tips, IELTS focus strategies, ENEM study techniques, Vestibular productivity hacks, Brazilian exam focus tips, How to avoid distractions while studying",
  };
}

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

  return (
    <div className="min-h-screen w-screen flex flex-col selection:bg-primary/30 selection:text-primary">
      <Card className="flex-grow flex flex-col holographic-panel-shadow bg-card/80 backdrop-blur-xl">
        <CardHeader className="border-b border-primary/20 pb-4">
          <div className="flex items-center justify-between">
            <CardTitle asChild>
              <h1 className="text-3xl font-black tracking-wider text-gradient-cyberpunk flex items-center">
                <InfoIcon className="mr-3 h-8 w-8" />
                FocusFlow Features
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
            Discover the powerful tools designed to enhance your productivity and maintain deep focus.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6 flex-grow overflow-y-auto">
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
