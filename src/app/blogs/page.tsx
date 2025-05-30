// src/app/blogs/page.tsx (Server Component)
import type { Metadata } from 'next';
import BlogsClient from './BlogsClient'; // Ensure this path is correct

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "FocusFlow Blogs: Productivity, Study Hacks & Exam Tips | AchieveWithFocus.com",
    description: "Explore FocusFlow's blog for expert articles on productivity strategies, time management, exam focus techniques for JEE, NEET, UPSC, SAT, ACT, A-Levels, and more. Achieve your goals!",
    keywords: "FocusFlow blog, productivity blog, exam tips, study strategies, time management, JEE focus, NEET preparation, UPSC study, SAT hacks, ACT tips, A-Levels revision, student wellness, mindfulness for exams, achievewithfocus.com, how to avoid distractions while studying, best productivity apps for students, study schedule for competitive exams, mindfulness for exam stress relief, last-minute exam preparation tips",
  };
}

export default function BlogsPageContainer() { // Renamed to avoid conflict if BlogsClient was named BlogsPage
  return <BlogsClient />;
}
