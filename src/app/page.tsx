
import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowRight, BrainCircuit, MaximizeIcon, Bot, FileText, BarChart, Trophy, Palette, Youtube, CheckSquare, Gamepad2, Sparkles } from 'lucide-react';
import Image from 'next/image';
import { Separator } from '@/components/ui/separator';
import Navbar from '@/components/layout/Navbar'; 
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import Script from 'next/script';
import Footer from '@/components/layout/Footer';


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

const StepCard = ({ number, icon: Icon, title, description }: { number: string, icon: React.ElementType, title: string, description: string }) => (
  <div className="relative bg-card/70 border-primary/20 p-6 rounded-lg text-center transform transition-transform duration-300 hover:scale-105">
    <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-accent flex items-center justify-center text-accent-foreground font-bold text-xl border-4 border-background">
      {number}
    </div>
    <Icon className="h-12 w-12 text-primary mx-auto my-6" />
    <h3 className="font-semibold text-primary mb-1 text-lg">{title}</h3>
    <p className="text-sm text-muted-foreground">{description}</p>
  </div>
);

// New SVG Background Component
const HeroBackground = () => (
  <div className="absolute inset-0 z-0 overflow-hidden bg-background-deep-space-start">
    <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" className="opacity-40 theme-day:opacity-60 theme-night:opacity-30">
        <defs>
            <filter id="blurry-filter">
                <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
                <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7" result="contrast" />
                <feBlend in="SourceGraphic" in2="contrast" />
            </filter>
            <radialGradient id="grad1" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
                <stop offset="0%" style={{stopColor:'hsl(var(--accent))',stopOpacity:0.8}} />
                <stop offset="100%" style={{stopColor:'hsl(var(--primary))',stopOpacity:0}} />
            </radialGradient>
            <radialGradient id="grad2" cx="20%" cy="80%" r="40%" fx="20%" fy="80%">
                <stop offset="0%" style={{stopColor:'hsl(var(--primary))',stopOpacity:0.7}} />
                <stop offset="100%" style={{stopColor:'hsl(var(--background))',stopOpacity:0}} />
            </radialGradient>
        </defs>
        <rect width="100%" height="100%" fill="hsl(var(--background-deep-space-end))" />
        <circle cx="30%" cy="40%" r="300" fill="url(#grad1)" filter="url(#blurry-filter)" />
        <circle cx="70%" cy="60%" r="400" fill="url(#grad2)" filter="url(#blurry-filter)" />
    </svg>
  </div>
);


export default function LandingPage() {
   const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [{
        "@type": "Question",
        "name": "How does FocusFlow improve my scores on exams like JEE, NEET, or SAT?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "FocusFlow improves scores by tackling the root cause of poor performance: broken focus. Our app enforces a distraction-free environment, helps you build study stamina, and uses AI to turn your passive study materials into active quizzes, which is scientifically proven to improve memory retention."
        }
      },{
        "@type": "Question",
        "name": "Is the AI quiz generator really free?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, the core features of FocusFlow, including the AI-powered PDF quiz generator, are available for free. We believe every student deserves access to tools that can help them succeed."
        }
      }, {
          "@type": "Question",
          "name": "What makes FocusFlow different from other Pomodoro timers?",
          "acceptedAnswer": {
              "@type": "Answer",
              "text": "FocusFlow is much more than a timer. While we use timer-based sessions, our app integrates a full suite of AI learning tools, strict tab-switching rules to enforce discipline, and a competitive leaderboard. It's a comprehensive ecosystem for deep work, not just a simple clock."
          }
      }]
  };
  
  return (
    <>
     <Script id="faq-schema-home" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="min-h-screen w-screen flex flex-col selection:bg-primary/30 selection:text-primary bg-background-deep-space-end">
        <Navbar active="Home" />

        <main className="flex-grow">
          {/* Hero Section */}
          <section className="relative w-full h-[70vh] sm:h-[80vh] flex items-center justify-center text-center overflow-hidden">
            <HeroBackground />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent z-10"></div>
            <div className="relative z-20 p-4">
              <h1 className="text-4xl md:text-6xl font-black tracking-tight text-foreground">
                Engineer Your Focus. Master Your Exams.
              </h1>
              <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-foreground/80">
                The ultimate AI-powered study environment for ambitious students. Conquer exams like JEE, NEET, SAT & UPSC by eliminating distractions and turning your notes into powerful quizzes.
              </p>
              <div className="mt-10">
                <Button asChild size="lg" className="h-14 text-lg btn-light-sweep">
                  <Link href="/app">Start Focusing Now <ArrowRight className="ml-2 h-5 w-5" /></Link>
                </Button>
              </div>
            </div>
          </section>

           {/* Why FocusFlow Section */}
          <section className="py-16 sm:py-24 bg-card/50">
              <div className="container mx-auto px-4">
                  <div className="text-center mb-12">
                      <h2 className="text-3xl md:text-4xl font-black text-gradient-cyberpunk">Why FocusFlow Delivers Results</h2>
                      <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80">
                          We built the tools you actually need to stop procrastinating and start achieving.
                      </p>
                  </div>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                      <FeatureCard 
                          icon={Bot}
                          title="AI-Powered Study Tools"
                          description="Generate comprehension quizzes from any PDF, get instant answers from our Focus Assistant, and receive motivational prompts to keep you going."
                      />
                      <FeatureCard 
                          icon={MaximizeIcon}
                          title="Immersive Focus Environment"
                          description="Our core timer only runs in a distraction-free fullscreen mode. Strict tab-switching rules ensure your focus remains unbroken."
                      />
                      <FeatureCard 
                          icon={Trophy}
                          title="Competitive Leaderboard"
                          description="Log your focus hours, climb the weekly and monthly leaderboards, and see how you stack up against a community of driven individuals."
                      />
                      <FeatureCard 
                          icon={Gamepad2}
                          title="Cognitive Games"
                          description="Take productive breaks with our 'Mind Arena' games, designed to sharpen your memory and calculation speed."
                      />
                       <FeatureCard 
                          icon={CheckSquare}
                          title="Active Recall Quizzes"
                          description="Reinforce your learning after each session with topic-based quizzes to ensure knowledge retention."
                      />
                      <FeatureCard 
                          icon={Youtube}
                          title="YouTube & PDF Integration"
                          description="Watch lectures or read study materials directly within the app, avoiding the distracting rabbit hole of other tabs."
                      />
                  </div>
              </div>
          </section>

          {/* How It Works Section */}
          <section className="py-16 sm:py-24">
              <div className="container mx-auto px-4">
                  <div className="text-center mb-12">
                      <h2 className="text-3xl md:text-4xl font-black text-gradient-cyberpunk">Your Path to Deep Work in 3 Steps</h2>
                  </div>
                  <div className="grid md:grid-cols-3 gap-12">
                      <StepCard number="1" icon={FileText} title="Upload & Configure" description="Set your session timer and upload your study materials—view your PDF notes or watch a YouTube lecture right inside the app." />
                      <StepCard number="2" icon={Bot} title="Activate & Focus" description="Enter our fullscreen immersive environment. The timer starts, distractions are blocked, and our AI assistant is ready to help." />
                      <StepCard number="3" icon={BarChart} title="Analyze & Master" description="After your session, generate an AI quiz from your notes to test your retention and see your focused time added to the leaderboard." />
                  </div>
              </div>
          </section>
          
          {/* Sample Question Section */}
          <section className="py-16 sm:py-24 bg-card/50">
            <div className="container mx-auto px-4">
               <div className="text-center mb-12">
                  <h2 className="text-3xl md:text-4xl font-black text-gradient-cyberpunk">See It In Action: From Problem to Mastery</h2>
                  <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80">
                      Here’s how FocusFlow helps you deconstruct a typical JEE Advanced problem.
                  </p>
              </div>
              <Card className="max-w-4xl mx-auto p-6 md:p-8 holographic-panel-shadow">
                  <h3 className="text-xl font-bold text-primary mb-4">Sample Problem (JEE Physics - Electromagnetism)</h3>
                  <p className="text-foreground/90 bg-muted/50 p-4 rounded-md mb-4">A conducting rod of length L = 1m and mass m = 1kg is free to slide on a pair of smooth parallel rails. A magnetic field B = 2T exists perpendicular to the plane of the rails. If a constant force F = 3N is applied to the rod, find its terminal velocity.</p>
                  
                  <Separator className="my-6 border-accent/30" />
                  
                  <div className="flex items-start gap-4">
                      <Bot className="h-8 w-8 text-accent flex-shrink-0 mt-1"/>
                      <div>
                          <h4 className="text-lg font-semibold text-accent mb-2">FocusFlow AI Explanation</h4>
                          <div className="prose prose-sm dark:prose-invert text-foreground/90">
                              <p>This is a classic problem combining mechanics and electromagnetism. Here's the breakdown:</p>
                              <ol>
                                  <li>As the rod moves with velocity 'v', it cuts magnetic flux, inducing an EMF (E = B * L * v).</li>
                                  <li>This EMF drives a current 'I' through the rod (assuming resistance R). Let's assume R=1 Ohm for simplicity. I = E / R = B L v / R.</li>
                                  <li>This current in the magnetic field creates a magnetic opposing force (F_m = I * L * B). Substituting 'I', we get F_m = (B² * L² * v) / R.</li>
                                  <li><strong>Terminal velocity</strong> is reached when the net force is zero, meaning the applied force F equals the opposing magnetic force F_m.</li>
                                  <li>So, F = (B² * L² * v_terminal) / R.</li>
                                  <li>Solving for v_terminal: v_terminal = (F * R) / (B² * L²) = (3 * 1) / (2² * 1²) = 3 / 4 = <strong>0.75 m/s</strong>.</li>
                              </ol>
                          </div>
                      </div>
                  </div>
                  
                   <Separator className="my-6 border-accent/30" />

                   <div className="flex items-start gap-4">
                      <CheckSquare className="h-8 w-8 text-green-400 flex-shrink-0 mt-1"/>
                       <div>
                          <h4 className="text-lg font-semibold text-green-400 mb-2">Learning Tip</h4>
                          <p className="text-foreground/90">The key concept here is "terminal velocity" in an electromagnetic context. It always occurs when the driving force is balanced by a velocity-dependent opposing force. After this session, use the FocusFlow AI Quiz generator on your electromagnetism PDF notes and specifically ask it to create questions about Lenz's Law and motional EMF to solidify this concept.</p>
                      </div>
                   </div>
              </Card>
            </div>
          </section>

          {/* Social Proof / Testimonial Section */}
          <section className="py-16 sm:py-24">
            <div className="container mx-auto px-4">
                 <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-black text-gradient-cyberpunk">Built for Achievers, By Achievers</h2>
                     <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80">
                        We're not just building a tool; we're building a community of focused, high-performing students.
                    </p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 items-center">
                    <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Card className="holographic-panel-shadow p-6">
                           <p className="text-md italic text-foreground/90">"The PDF quiz generator is a game-changer. I turned my chemistry notes into a custom test and found gaps I never knew I had. My mock test scores are up 15%."</p>
                           <p className="mt-4 font-bold text-lg text-primary">— Rohan S., JEE Aspirant</p>
                        </Card>
                        <Card className="holographic-panel-shadow p-6">
                           <p className="text-md italic text-foreground/90">"The strict fullscreen mode and tab monitoring sounded intense, but it's what I needed. It's like having a personal proctor that keeps me honest. My study hours are finally productive."</p>
                           <p className="mt-4 font-bold text-lg text-primary">— Aisha K., NEET Aspirant</p>
                        </Card>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-card/60 p-4 rounded-lg text-center border border-primary/20"><p className="text-3xl font-bold text-accent">1000+</p><p className="text-sm text-muted-foreground">Focus Hours Logged</p></div>
                        <div className="bg-card/60 p-4 rounded-lg text-center border border-primary/20"><p className="text-3xl font-bold text-accent">50+</p><p className="text-sm text-muted-foreground">Active Students</p></div>
                        <div className="bg-card/60 p-4 rounded-lg text-center border border-primary/20"><p className="text-3xl font-bold text-accent">2500+</p><p className="text-sm text-muted-foreground">AI Quizzes Generated</p></div>
                        <div className="bg-card/60 p-4 rounded-lg text-center border border-primary/20"><p className="text-3xl font-bold text-accent">Top 5%</p><p className="text-sm text-muted-foreground">Leaderboard Focus</p></div>
                    </div>
                </div>
            </div>
          </section>

          {/* FAQ Section */}
           <section className="py-16 sm:py-24 border-t border-primary/20">
              <div className="container mx-auto px-4 max-w-4xl">
                   <div className="text-center mb-12">
                      <h2 className="text-3xl md:text-4xl font-black text-gradient-cyberpunk">Frequently Asked Questions</h2>
                  </div>
                  <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                      <AccordionTrigger className="text-lg">How does FocusFlow improve my scores on exams like JEE, NEET, or SAT?</AccordionTrigger>
                      <AccordionContent className="text-base text-foreground/80">
                        FocusFlow improves scores by tackling the root cause of poor performance: broken focus. Our app enforces a distraction-free environment, helps you build study stamina, and uses AI to turn your passive study materials into active quizzes, which is scientifically proven to improve memory retention.
                      </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                      <AccordionTrigger className="text-lg">Is the AI quiz generator really free?</AccordionTrigger>
                      <AccordionContent className="text-base text-foreground/80">
                        Yes, the core features of FocusFlow, including the AI-powered PDF quiz generator, are available for free. We believe every student deserves access to tools that can help them succeed.
                      </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                      <AccordionTrigger className="text-lg">What makes FocusFlow different from other Pomodoro timers?</AccordionTrigger>
                      <AccordionContent className="text-base text-foreground/80">
                       FocusFlow is much more than a timer. While we use timer-based sessions, our app integrates a full suite of AI learning tools, strict tab-switching rules to enforce discipline, and a competitive leaderboard. It's a comprehensive ecosystem for deep work, not just a simple clock.
                      </AccordionContent>
                    </AccordionItem>
                     <AccordionItem value="item-4">
                      <AccordionTrigger className="text-lg">Can I use FocusFlow for subjects other than science and math?</AccordionTrigger>
                      <AccordionContent className="text-base text-foreground/80">
                        Absolutely! FocusFlow is subject-agnostic. The PDF quiz generator works brilliantly for history, literature, law, or any subject where you have text-based notes. The focus environment is beneficial for any task that requires concentration, from writing essays to coding.
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
              </div>
           </section>
          
        </main>
        <Footer />
      </div>
    </>
  );
}
