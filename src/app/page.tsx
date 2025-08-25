
import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, BrainCircuit, CheckCircle, MaximizeIcon, Users, Zap, YoutubeIcon, ImageIcon } from 'lucide-react';
import { AppHeaderContent } from '@/components/focus-flow/AppHeaderContent';
import Image from 'next/image';
import { Separator } from '@/components/ui/separator';

const siteUrl = 'https://achievewithfocus.com';

export const metadata: Metadata = {
  title: 'FocusFlow: AI Study App for JEE, NEET, SAT & More',
  description: "Boost productivity with FocusFlow's AI assistant, PDF quiz generator, and focus timer. Perfect for JEE, NEET, SAT, UPSC exam preparation.",
  keywords: [
    "FocusFlow", "productivity app", "exam focus", "study timer", "AI assistant", 
    "PDF viewer", "YouTube integration", "quiz generator", "achieve goals", 
    "time management", "study hacks", "mindfulness for focus", "how to stay focused",
    "achievewithfocus.com", "productivity strategies", "goal-setting techniques",
    "time management tips", "best productivity apps for students", "how to avoid distractions while studying",
    "JEE", "NEET", "UPSC", "CBSE exam time management", "JEE focus tips", "NEET preparation", "UPSC study strategies",
    "SAT", "ACT", "A-Levels", "GCSE", "GMAT", "GRE", "MCAT", 
    "SAT study hacks", "ACT tips", "A-Levels revision", "GCSE focus", "College exam productivity",
    "UKCAT exam preparation", "MCAT study plan", "IELTS focus strategies",
    "ENEM", "Vestibular productivity hacks", "Brazilian exam focus tips",
    "student productivity", "work focus app", "deep work app"
  ],
  openGraph: {
    title: 'FocusFlow: AI Study App for JEE, NEET, SAT & More',
    description: "Boost productivity with FocusFlow's AI assistant, PDF quiz generator, and focus timer. Perfect for JEE, NEET, SAT, UPSC exam preparation.",
    url: siteUrl,
    images: [`${siteUrl}/og-focusflow-main.png`],
  },
  twitter: {
    title: 'FocusFlow: AI Study App for JEE, NEET, SAT & More',
    description: "Boost productivity with FocusFlow's AI assistant, PDF quiz generator, and focus timer. Perfect for JEE, NEET, SAT, UPSC exam preparation.",
    images: [`${siteUrl}/twitter-focusflow-main.png`],
  },
  alternates: {
    canonical: siteUrl,
  },
};

const FeatureCard = ({ icon: Icon, title, description, children }: { icon: React.ElementType, title: string, description: string, children?: React.ReactNode }) => (
  <div className="bg-card/60 p-6 rounded-lg border border-primary/20 transform transition-transform duration-300 hover:-translate-y-2 flex flex-col">
    <Icon className="h-10 w-10 text-accent mb-4" />
    <h3 className="text-xl font-bold text-primary mb-2">{title}</h3>
    <p className="text-base text-foreground/80 flex-grow">{description}</p>
    {children && <div className="mt-4">{children}</div>}
  </div>
);

const TestimonialCard = ({ quote, author, school }: { quote: string, author: string, school: string }) => (
    <Card className="bg-card/70 border-primary/20 flex flex-col items-center text-center p-6">
        <p className="text-foreground/90 italic">"{quote}"</p>
        <p className="mt-4 font-bold text-primary">{author}</p>
        <p className="text-sm text-muted-foreground">{school}</p>
    </Card>
);

export default function LandingPage() {
  // isMobile is not available on server components, so we pass undefined.
  // The header will render its desktop version by default, which is acceptable for SEO crawlers.
  // The client-side hydration will then correctly render the mobile or desktop version.
  return (
    <div className="min-h-screen w-screen flex flex-col selection:bg-primary/30 selection:text-primary bg-background-deep-space-end">
      <header className="sticky top-0 z-50 p-3 border-b border-primary/20 bg-background-deep-space-end/50 backdrop-blur-sm">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl sm:text-3xl font-black tracking-wider text-gradient-cyberpunk">
            <Link href="/">FocusFlow</Link>
          </h1>
          <AppHeaderContent isMobile={false} />
        </div>
      </header>

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="container mx-auto px-4 py-16 sm:py-24 text-center">
            <h2 className="text-4xl md:text-6xl font-black tracking-tight text-gradient-cyberpunk">
                Unlock Peak Productivity with Your AI Study Partner
            </h2>
            <p className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-foreground/80">
              FocusFlow is an intelligent productivity app designed for students and professionals preparing for competitive exams like <strong>JEE, NEET, SAT, and UPSC</strong>. Eliminate distractions, generate quizzes from your notes, and enter a state of deep focus.
            </p>
            <div className="mt-10">
                <Button asChild size="lg" className="h-14 text-lg btn-light-sweep">
                    <Link href="/app">Launch FocusFlow Free <ArrowRight className="ml-2 h-5 w-5" /></Link>
                </Button>
            </div>
            <div className="mt-12 max-w-4xl mx-auto">
                 <Image src="https://raw.githubusercontent.com/officialadityaaa/resources/refs/heads/main/Screenshot%202025-08-25%20213654.png" alt="FocusFlow App Screenshot showing the PDF Quiz Generator" width={1000} height={500} className="rounded-lg shadow-2xl shadow-primary/20 border-2 border-primary/30" />
            </div>
        </section>

        {/* Features Section */}
        <section className="py-16 sm:py-24 bg-card/50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h3 className="text-3xl md:text-4xl font-black text-gradient-cyberpunk">A Smarter Way to Prepare and Perform</h3>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80">
                        Everything you need to conquer your exams and achieve your goals.
                    </p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <FeatureCard 
                        icon={BrainCircuit}
                        title="AI-Powered Study Tools"
                        description="Generate comprehension quizzes from any PDF, get instant answers from our Focus Assistant, and receive motivational prompts to keep you going."
                    >
                      <Image src="https://raw.githubusercontent.com/officialadityaaa/resources/main/Screenshot%202025-08-25%20213620.png?raw=true" alt="FocusFlow Chatbot assisting a user" width={800} height={400} className="rounded-md shadow-lg border border-primary/20" />
                    </FeatureCard>
                    <FeatureCard 
                        icon={MaximizeIcon}
                        title="Immersive Focus Environment"
                        description="Our core timer only runs in a distraction-free fullscreen mode. Strict tab-switching rules ensure your focus remains unbroken."
                    >
                      <Image src="https://raw.githubusercontent.com/officialadityaaa/resources/blob/main/Screenshot%202025-08-25%20213608.png?raw=true" alt="Immersive theme view with timer overlay" width={800} height={400} className="rounded-md shadow-lg border border-primary/20" />
                    </FeatureCard>
                    <FeatureCard 
                        icon={Users}
                        title="Competitive Leaderboard"
                        description="Log your focus hours, climb the weekly and monthly leaderboards, and see how you stack up against a community of driven individuals."
                    />
                     <FeatureCard 
                        icon={Zap}
                        title="Cognitive Games"
                        description="Take productive breaks with our 'Mind Arena' games, designed to sharpen your memory and calculation speed."
                    />
                     <FeatureCard 
                        icon={CheckCircle}
                        title="Active Recall Quizzes"
                        description="Reinforce your learning after each session with topic-based quizzes to ensure knowledge retention."
                    />
                     <FeatureCard 
                        icon={YoutubeIcon}
                        title="YouTube & PDF Integration"
                        description="Watch lectures or read study materials directly within the app, avoiding the distracting rabbit hole of other tabs."
                    >
                      <Image src="https://raw.githubusercontent.com/officialadityaaa/resources/main/Screenshot%202025-08-25%20213620.png?raw=true" alt="YouTube video playing inside FocusFlow" width={800} height={400} className="rounded-md shadow-lg border border-primary/20" />
                    </FeatureCard>
                </div>
            </div>
        </section>

        {/* Social Proof Section */}
        <section className="py-16 sm:py-24">
            <div className="container mx-auto px-4">
                 <div className="text-center mb-12">
                    <h3 className="text-3xl md:text-4xl font-black text-gradient-cyberpunk">Trusted by Ambitious Achievers</h3>
                </div>
                <div className="grid md:grid-cols-3 gap-8">
                    <TestimonialCard 
                        quote="FocusFlow's PDF quiz generator completely changed how I revise for NEET. I finally feel like I'm actively learning, not just re-reading."
                        author="Priya S."
                        school="NEET Aspirant"
                    />
                     <TestimonialCard 
                        quote="The strict fullscreen mode and tab monitoring were the tough love I needed to stop procrastinating for my UPSC prep. My daily study hours have doubled."
                        author="Rohan M."
                        school="UPSC Aspirant"
                    />
                     <TestimonialCard 
                        quote="As a JEE student, managing the vast syllabus is overwhelming. FocusFlow helps me break it down into manageable chunks. The leaderboard adds a fun, competitive edge."
                        author="Aarav K."
                        school="JEE Advanced Aspirant"
                    />
                </div>
            </div>
        </section>
        
        {/* Final Visual Section */}
        <section className="container mx-auto px-4 py-16 sm:py-24 text-center">
            <div className="mt-12 max-w-5xl mx-auto">
                 <Image src="https://raw.githubusercontent.com/officialadityaaa/resources/refs/heads/main/yupp-generated-image-421034.png" alt="FocusFlow App Interface showing a study session in progress" width={1200} height={600} className="rounded-lg shadow-2xl shadow-primary/20 border-2 border-primary/30" />
            </div>
        </section>
      </main>

      <footer className="border-t border-primary/20 py-8">
        <div className="container mx-auto text-center">
            <div className="mb-6">
                <h4 className="text-lg font-bold text-primary">A Note from the Creator</h4>
                <p className="mt-2 max-w-xl mx-auto text-foreground/80">
                    "Hi, I'm Aditya Boudh, a 4th-year student at IIT Patna. I built FocusFlow out of a passion for all things tech and a desire to create tools that genuinely help people concentrate and achieve their goals in a world full of distractions."
                </p>
            </div>
            <Separator className="my-6 border-primary/20 max-w-xs mx-auto" />
            <p className="text-muted-foreground">&copy; {new Date().getFullYear()} FocusFlow. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
