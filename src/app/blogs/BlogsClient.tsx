
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeftIcon, BookOpenTextIcon, ClockIcon, TargetIcon, CalendarIcon, BrainIcon } from 'lucide-react'; // Corrected import for Clock, Target, etc.
import Link from 'next/link';
import { useState } from 'react';
import type React from 'react';

const blogPosts = [
  {
    id: 1,
    title: "Proven Time-Management Techniques for Busy Students",
    description: "Master the Pomodoro Technique, time-blocking, Eisenhower Matrix, and digital planning tools to maximize your productivity.",
    readTime: "8 min read",
    category: "Productivity",
    icon: ClockIcon,
    content: `<h1>Proven Time-Management Techniques for Busy Students</h1>

Being a student means juggling multiple responsibilities. The key to academic success isn't just working harder—it's working smarter.

<h2>The Pomodoro Technique: Work in Focused Bursts</h2>

The Pomodoro Technique is one of the most effective methods for maintaining focus and preventing burnout.

<h3>How it works:</h3>
<ol>
  <li>Choose a specific task to work on</li>
  <li>Set a timer for 25 minutes (one "Pomodoro")</li>
  <li>Work with complete focus until the timer rings</li>
  <li>Take a 5-minute break</li>
  <li>After every 4 Pomodoros, take a longer 15-30 minute break</li>
</ol>

<h3>Why it's effective for students:</h3>
<ul>
  <li>Breaks large assignments into manageable chunks</li>
  <li>Creates urgency that combats procrastination</li>
  <li>Provides regular breaks to maintain mental freshness</li>
  <li>Makes it easier to track time spent on different subjects</li>
</ul>

<h2>Time-Blocking: Schedule Your Day Like a CEO</h2>

Time-blocking involves dividing your day into specific blocks of time, each dedicated to particular activities.

<h3>Sample time-blocked schedule:</h3>
<ul>
  <li>7:00-9:00 AM: Deep work (most challenging subject)</li>
  <li>9:00-12:00 PM: Classes</li>
  <li>12:00-1:00 PM: Lunch and mental break</li>
  <li>1:00-3:00 PM: Classes</li>
  <li>3:00-4:00 PM: Review notes</li>
  <li>4:00-6:00 PM: Assignments and homework</li>
</ul>

<h2>The Eisenhower Matrix: Prioritize Like a Pro</h2>

This matrix helps you categorize tasks based on urgency and importance:

<h3>Quadrant 1 (Urgent + Important): Crisis situations</h3>
<ul>
  <li>Assignments due tomorrow</li>
  <li>Studying for exams this week</li>
</ul>

<h3>Quadrant 2 (Not Urgent + Important): Prevention and planning</h3>
<ul>
  <li>Long-term project planning</li>
  <li>Regular study sessions</li>
  <li>Skill development</li>
</ul>
<p><strong>Strategy:</strong> Focus most energy on Quadrant 2 to prevent Quadrant 1 crises.</p>

<h2>Digital Planning Tools</h2>

<h3>Essential tools:</h3>
<ul>
  <li><strong>Google Calendar:</strong> Perfect for time-blocking</li>
  <li><strong>Todoist:</strong> Powerful project organization</li>
  <li><strong>Notion:</strong> All-in-one workspace</li>
  <li><strong>Forest:</strong> Gamifies the Pomodoro technique</li>
</ul>

<h2>The Two-Minute Rule</h2>

<p>If a task takes less than two minutes, do it immediately rather than adding it to your to-do list.</p>

<h3>Examples:</h3>
<ul>
  <li>Replying to simple emails</li>
  <li>Filing notes in folders</li>
  <li>Adding due dates to calendar</li>
</ul>
<p><em>Start implementing these techniques gradually. The best system is the one you can maintain consistently.</em></p>`
  },
  {
    id: 2,
    title: "How to Build a Daily Study Routine That Actually Works",
    description: "Step-by-step guide to creating morning vs. evening study blocks, incorporating breaks, and designing effective review sessions.",
    readTime: "10 min read",
    category: "Study Methods",
    icon: TargetIcon,
    content: `<h1>How to Build a Daily Study Routine That Actually Works</h1>

Creating a sustainable study routine is crucial for academic success. Here's your step-by-step guide.

<h2>Step 1: Assess Your Natural Rhythms</h2>

Before building your routine, understand when you're naturally most alert.

<h3>Questions to ask yourself:</h3>
<ul>
  <li>When do you feel most energetic during the day?</li>
  <li>What time do you naturally want to wake up?</li>
  <li>When do you find it easiest to concentrate on difficult material?</li>
</ul>

<h2>Step 2: Choose Your Study Schedule Style</h2>

<h3>Morning Study Blocks (6:00-10:00 AM)</h3>
<p><strong>Advantages:</strong></p>
<ul>
  <li>Brain is fresh and uncluttered</li>
  <li>Fewer distractions</li>
  <li>Sense of accomplishment early</li>
  <li>Consistent routine regardless of evening plans</li>
</ul>
<p><strong>Best for:</strong></p>
<ul>
  <li>Complex problem-solving (math, physics)</li>
  <li>Memorization and review</li>
  <li>Writing and creative work</li>
</ul>
<p><strong>Sample morning routine:</strong></p>
<ul>
  <li>6:00 AM: Wake up, light breakfast</li>
  <li>6:30-8:00 AM: Most challenging subject</li>
  <li>8:00-8:15 AM: Break and snack</li>
  <li>8:15-9:45 AM: Second priority subject</li>
  <li>9:45-10:00 AM: Review and plan</li>
</ul>

<h3>Evening Study Blocks (7:00-11:00 PM)</h3>
<p><strong>Advantages:</strong></p>
<ul>
  <li>Can process the day's lessons</li>
  <li>More time for deep work</li>
  <li>Better for group study</li>
  <li>Allows daytime flexibility</li>
</ul>
<p><strong>Best for:</strong></p>
<ul>
  <li>Review and consolidation</li>
  <li>Group projects</li>
  <li>Reading and research</li>
</ul>

<h2>Step 3: Structure Your Study Sessions</h2>

<h3>The Ideal Study Session:</h3>

<p><strong>Preparation (5 minutes):</strong></p>
<ul>
  <li>Clear your study space</li>
  <li>Gather materials</li>
  <li>Review session goals</li>
</ul>

<p><strong>Warm-up (10 minutes):</strong></p>
<ul>
  <li>Review previous material</li>
  <li>Quick brain dump</li>
  <li>Set specific objectives</li>
</ul>

<p><strong>Deep Work (25-45 minutes):</strong></p>
<ul>
  <li>Focus on challenging tasks</li>
  <li>Use active learning techniques</li>
  <li>Take notes by hand</li>
</ul>

<p><strong>Break (5-15 minutes):</strong></p>
<ul>
  <li>Step away from study space</li>
  <li>Light physical activity</li>
  <li>Hydrate and snack</li>
</ul>

<p><strong>Review (10-15 minutes):</strong></p>
<ul>
  <li>Summarize what you learned</li>
  <li>Connect to existing knowledge</li>
  <li>Note questions or unclear concepts</li>
</ul>

<h2>Step 4: Different Types of Study Activities</h2>

<h3>Active Recall:</h3>
<ul>
  <li>Quiz yourself without notes</li>
  <li>Explain concepts out loud</li>
  <li>Use flashcards</li>
  <li>Write summaries from memory</li>
</ul>

<h3>Spaced Repetition:</h3>
<ul>
  <li>Review at increasing intervals</li>
  <li>Use apps like Anki</li>
  <li>Schedule reviews for 1 day, 1 week, 1 month</li>
</ul>

<h3>Practice and Application:</h3>
<ul>
  <li>Work through problems</li>
  <li>Complete sample exams</li>
  <li>Apply concepts to real scenarios</li>
</ul>

<h2>Step 5: Weekly Study Schedule</h2>
<p><strong>Monday:</strong> Week planning and heavy lifting</p>
<p><strong>Tuesday-Thursday:</strong> Consistent progress</p>
<p><strong>Friday:</strong> Review and catch-up</p>
<p><strong>Weekend:</strong> Deep work and preparation</p>

<h2>Step 6: Build in Flexibility</h2>

<p><strong>The 80/20 Rule:</strong> Stick to routine 80% of the time, allow 20% flexibility.</p>

<h3>Essential self-care:</h3>
<ul>
  <li>7-9 hours of sleep</li>
  <li>Regular meals and hydration</li>
  <li>Physical activity</li>
  <li>Social connections</li>
  <li>One full rest day per week</li>
</ul>

<h2>Creating Your Action Plan</h2>
<p><strong>Week 1:</strong> Foundation building - assess rhythms, choose schedule</p>
<p><strong>Week 2:</strong> Technique integration - implement Pomodoro, time-blocking</p>
<p><strong>Week 3:</strong> Routine refinement - adjust based on what works</p>
<p><strong>Week 4:</strong> Optimization - fine-tune for sustainability</p>
<p><em>Remember: Consistency over perfection. Start small and build gradually.</em></p>`
  }
];

// Define the type for a blog post
interface BlogPost {
  id: number;
  title: string;
  description: string;
  readTime: string;
  category: string;
  icon: React.ElementType;
  content: string;
}

export default function BlogsClient() {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  if (selectedPost) {
    const IconComponent = selectedPost.icon;
    return (
      <div className="min-h-screen w-screen flex flex-col selection:bg-primary/30 selection:text-primary">
        <Card className="flex-grow flex flex-col holographic-panel-shadow bg-card/80 backdrop-blur-xl">
          <CardHeader className="border-b border-primary/20 pb-4 sticky top-0 z-10 bg-card/80 backdrop-blur-md">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Button 
                  onClick={() => setSelectedPost(null)}
                  variant="ghost" 
                  size="icon" 
                  className="text-primary hover:bg-primary/10"
                  aria-label="Back to Blogs"
                >
                  <ArrowLeftIcon className="h-5 w-5" />
                </Button>
                <div>
                  <h1 className="text-2xl font-black tracking-wider text-gradient-cyberpunk">
                    {selectedPost.title}
                  </h1>
                  <div className="flex items-center space-x-4 mt-2">
                    <span className="px-2 py-1 bg-primary/20 text-primary text-xs rounded-full">
                      {selectedPost.category}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {selectedPost.readTime}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-6 flex-grow overflow-y-auto">
             {/* Using dangerouslySetInnerHTML to render HTML content from blog posts */}
            <div className="prose prose-lg max-w-none dark:prose-invert text-foreground leading-relaxed prose-headings:text-gradient-cyberpunk prose-strong:text-primary"
                 dangerouslySetInnerHTML={{ __html: selectedPost.content }} />
          </CardContent>
          <CardFooter className="border-t border-primary/20 pt-4 flex justify-between sticky bottom-0 bg-card/80 backdrop-blur-md">
            <Button 
              onClick={() => setSelectedPost(null)}
              variant="outline" 
              className="btn-neural-reset border-primary/40 hover:bg-primary/10 hover:text-primary"
            >
              <ArrowLeftIcon className="mr-2 h-4 w-4" />
              Back to Blogs
            </Button>
          </CardFooter>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-screen flex flex-col selection:bg-primary/30 selection:text-primary">
      <Card className="flex-grow flex flex-col holographic-panel-shadow bg-card/80 backdrop-blur-xl">
        <CardHeader className="border-b border-primary/20 pb-4">
          <div className="flex items-center justify-between">
             <h1 className="text-3xl font-black tracking-wider text-gradient-cyberpunk flex items-center">
                <BookOpenTextIcon className="mr-3 h-8 w-8" />
                FocusFlow Blogs
              </h1>
            <Button asChild variant="ghost" size="icon" className="text-primary hover:bg-primary/10">
              <Link href="/">
                <ArrowLeftIcon className="h-6 w-6" />
                <span className="sr-only">Back to FocusFlow</span>
              </Link>
            </Button>
          </div>
          <CardDescription className="text-foreground/80 pt-1">
            Master your productivity with expert insights and proven study strategies.
          </CardDescription>
        </CardHeader>
        
        <CardContent className="p-6 flex-grow">
          <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
            {blogPosts.map((post) => {
              const IconComponent = post.icon;
              return (
                <Card 
                  key={post.id}
                  className="group cursor-pointer transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-1 bg-card/60 backdrop-blur-sm border-primary/20 hover:border-primary/40 flex flex-col"
                  onClick={() => setSelectedPost(post)}
                >
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                          <IconComponent className="h-6 w-6 text-primary" />
                        </div>
                        <span className="px-2.5 py-1 bg-accent/10 text-accent text-xs rounded-full group-hover:bg-accent/20 transition-colors">
                          {post.category}
                        </span>
                      </div>
                      <span className="text-sm text-muted-foreground pt-1">
                        {post.readTime}
                      </span>
                    </div>
                    <CardTitle className="text-xl font-bold group-hover:text-primary transition-colors duration-300">
                      {post.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0 flex-grow">
                    <CardDescription className="text-foreground/70 leading-relaxed line-clamp-3">
                      {post.description}
                    </CardDescription>
                  </CardContent>
                  <CardFooter className="pt-2 pb-4">
                    <div
                      className="w-full justify-start p-0 h-auto text-primary hover:text-primary group-hover:translate-x-1 transition-transform duration-300 flex items-center"
                    >
                      Read Article
                      <ArrowLeftIcon className="ml-2 h-4 w-4 rotate-180 transition-transform group-hover:translate-x-1" />
                    </div>
                  </CardFooter>
                </Card>
              );
            })}
          </div>
          
          <div className="mt-12 p-6 bg-gradient-to-br from-primary/10 via-primary/5 to-accent/10 rounded-lg border border-primary/20">
            <div className="flex items-center space-x-3 mb-4">
              <BrainIcon className="h-6 w-6 text-primary" />
              <h3 className="text-xl font-semibold text-foreground">
                Why These Techniques Work
              </h3>
            </div>
            <p className="text-foreground/80 leading-relaxed mb-4">
              Our blog content is based on cognitive science research and proven methodologies used by top-performing students worldwide. Each technique has been tested and refined to help you achieve maximum focus and productivity.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              <div className="text-center p-4 bg-card/60 rounded-lg border border-primary/20">
                <CalendarIcon className="h-8 w-8 text-primary mx-auto mb-2" />
                <h4 className="font-semibold text-foreground mb-1">Time Management</h4>
                <p className="text-sm text-muted-foreground">Proven scheduling techniques</p>
              </div>
              <div className="text-center p-4 bg-card/60 rounded-lg border border-primary/20">
                <TargetIcon className="h-8 w-8 text-primary mx-auto mb-2" />
                <h4 className="font-semibold text-foreground mb-1">Focus Methods</h4>
                <p className="text-sm text-muted-foreground">Science-backed concentration</p>
              </div>
              <div className="text-center p-4 bg-card/60 rounded-lg border border-primary/20">
                <BrainIcon className="h-8 w-8 text-primary mx-auto mb-2" />
                <h4 className="font-semibold text-foreground mb-1">Study Strategies</h4>
                <p className="text-sm text-muted-foreground">Effective learning techniques</p>
              </div>
            </div>
          </div>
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
