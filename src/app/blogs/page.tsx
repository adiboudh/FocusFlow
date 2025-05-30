
// src/app/blogs/page.tsx (Server Component)
import type { Metadata } from 'next';
import BlogsClient from './BlogsClient'; // Ensure this path is correct

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "FocusFlow Blog: Productivity & Exam Tips | AchieveWithFocus.com",
    description: "Our FocusFlow blog offers productivity strategies, time management tips, and exam focus techniques for students tackling JEE, NEET, UPSC, SAT, ACT, A-Levels, and more. Content coming soon!",
    keywords: "FocusFlow blog, productivity blog, exam tips, study strategies, time management, JEE focus, NEET preparation, UPSC study, SAT hacks, ACT tips, A-Levels revision, student wellness, mindfulness for exams, achievewithfocus.com, how to avoid distractions while studying, best productivity apps for students, study schedule for competitive exams, mindfulness for exam stress relief, last-minute exam preparation tips",
  };
}

export default function BlogsPage() {
  return <BlogsClient />;
}
