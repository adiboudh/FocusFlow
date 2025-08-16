
'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AppHeaderContent } from '@/components/focus-flow/AppHeaderContent';
import { useIsMobile } from '@/hooks/use-mobile';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { 
    InfoIcon, MaximizeIcon, MonitorPlayIcon, SparklesIcon, BotIcon, FileTextIcon, VideoIcon, 
    ImageIcon, ListChecksIcon, BrainCircuitIcon, ClockIcon, TrophyIcon, ViewIcon, Gamepad2Icon 
} from 'lucide-react';

interface FeatureItemProps {
  icon: React.ElementType;
  title: string;
  description: string;
}

const FeatureItem: React.FC<FeatureItemProps> = ({ icon: Icon, title, description }) => (
  <li className="flex items-start space-x-4 py-4">
    <div className="flex-shrink-0 mt-1 p-3 bg-primary/10 rounded-lg">
      <Icon className="h-7 w-7 text-primary" />
    </div>
    <div>
      <h3 className="text-xl font-bold text-foreground">{title}</h3>
      <p className="text-base text-muted-foreground mt-1">{description}</p>
    </div>
  </li>
);

const features: FeatureItemProps[] = [
  {
    icon: MaximizeIcon,
    title: 'Immersive Fullscreen Mode',
    description: 'The core of FocusFlow. The session timer only runs when the app is in fullscreen mode, creating a distraction-free digital environment. The timer automatically pauses if you exit, ensuring every second counted is a second focused.',
  },
  {
    icon: MonitorPlayIcon,
    title: 'Strict Tab Activity Monitoring',
    description: 'To enforce deep work, your session is monitored. Switching tabs more than 3 times or staying away for over 2 minutes per switch will trigger a full session reset, training you to stay on task.',
  },
  {
    icon: ClockIcon,
    title: 'Session Extension Prompt',
    description: 'When your timer is about to run out, a non-intrusive prompt appears, offering to extend your session. This allows you to continue your flow state without interruption if you\'re making great progress.',
  },
  {
    icon: SparklesIcon,
    title: 'Motivational Prompts',
    description: 'Receive periodic motivational quotes from a curated list to keep your morale and energy high during long study sessions. A small boost can make a big difference.',
  },
  {
    icon: BotIcon,
    title: 'Integrated AI Focus Assistant',
    description: 'Powered by Gemini, our chat assistant is available during your session. Ask for quick definitions, solve a doubt, or get a brief explanation without leaving the app and breaking your concentration.',
  },
  {
    icon: FileTextIcon,
    title: 'Built-in PDF Viewer',
    description: 'Upload and read your study notes, textbooks, or research papers directly within FocusFlow. It even includes its own internal fullscreen option for an immersive reading experience.',
  },
  {
    icon: BrainCircuitIcon,
    title: 'AI-Powered PDF Quiz Generator',
    description: 'Transform your learning from passive to active. Upload any PDF, and our AI will analyze the text (using Google Cloud Vision API) to generate a multiple-choice quiz, helping you test your comprehension and retention.',
  },
  {
    icon: VideoIcon, 
    title: 'Integrated YouTube Player',
    description: 'Need to watch a lecture, tutorial, or a study-with-me video? Paste any YouTube link to watch it directly inside FocusFlow, avoiding the distracting YouTube homepage and recommendations.',
  },
  {
    icon: ImageIcon,
    title: 'Immersive Visual Themes',
    description: 'Customize your focus environment. Choose from beautiful, pre-selected background themes or upload your own image to create a personalized, full-screen immersive space with a timer overlay.',
  },
  {
    icon: ListChecksIcon,
    title: 'Post-Session Topic Quiz',
    description: 'After your session timer ends, you have the option to generate a quick quiz on the topic you just studied. This reinforces learning through active recall, one of the most effective study techniques.',
  },
  {
    icon: TrophyIcon,
    title: 'Competitive Leaderboard',
    description: 'Stay motivated by seeing how your focused hours stack up against others. The leaderboard tracks weekly and monthly progress, adding a healthy competitive edge to your productivity goals.',
  },
  {
    icon: Gamepad2Icon,
    title: 'Mind Arena: Cognitive Games',
    description: 'Take a productive break with our suite of brain-training games. Sharpen your calculation speed with "Speed Math Challenge" or test your recall with "Circle Memory Challenge".',
  },
  {
    icon: ViewIcon,
    title: 'Interactive Visualizations',
    description: 'Engage your mind differently during breaks. Explore calming experiences like the interactive "Zen Garden", the educational "Solar System Voyage", or the futuristic "Data Stream Nexus".',
  },
];

export default function FeaturesClient() {
  const isMobile = useIsMobile();
  const stickyHeaderClass = "sticky z-[51] backdrop-blur-sm bg-background-deep-space-end/50";

  return (
    <div className="min-h-screen w-screen flex flex-col selection:bg-primary/30 selection:text-primary">
      <Card className="flex-grow flex flex-col holographic-panel-shadow bg-card/80 backdrop-blur-xl">
        <CardHeader 
          className={cn(
            "flex flex-row justify-between items-center p-3 border-b border-primary/20 flex-shrink-0",
            !isMobile && `${stickyHeaderClass} top-0`
          )}
        >
          <CardTitle asChild className="text-2xl sm:text-3xl font-black tracking-wider text-gradient-cyberpunk">
            <Link href="/">FocusFlow</Link>
          </CardTitle>
          <AppHeaderContent isMobile={isMobile} />
        </CardHeader>
        
        <CardContent className="p-4 sm:p-6 flex-grow overflow-y-auto">
          <div className="mb-8 text-center max-w-4xl mx-auto">
            <h2 className="text-4xl font-black tracking-wider text-gradient-cyberpunk flex items-center justify-center">
                <InfoIcon className="mr-3 h-10 w-10" />
                FocusFlow Feature Deep Dive
            </h2>
            <p className="text-foreground/80 pt-2 text-lg">
              This is your command center for peak performance. Discover how each tool is meticulously designed to enhance your productivity, minimize distractions, and maximize your learning potential.
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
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
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
