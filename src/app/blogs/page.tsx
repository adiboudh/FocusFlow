
import type { Metadata } from 'next';
import BlogsClient from './BlogsClient'; 

const siteUrl = 'https://achievewithfocus.com';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "FocusFlow Blog: Productivity, Study Hacks & Exam Tips",
    description: "Explore the FocusFlow blog for expert articles on productivity strategies, time management, and exam focus techniques for JEE, NEET, UPSC, SAT, ACT, A-Levels, and more.",
    keywords: [
        "FocusFlow blog", "productivity blog", "exam tips", "study strategies", "time management", 
        "JEE focus", "NEET preparation", "UPSC study", "SAT hacks", "ACT tips", "A-Levels revision", 
        "student wellness", "mindfulness for exams", "achievewithfocus.com", 
        "how to avoid distractions while studying", "best productivity apps for students", 
        "study schedule for competitive exams", "mindfulness for exam stress relief", 
        "last-minute exam preparation tips"
    ],
     openGraph: {
        title: "FocusFlow Blog: Productivity & Study Insights",
        description: "Articles on time management, exam strategies, and focus techniques from FocusFlow.",
        url: `${siteUrl}/blogs`,
        images: [`${siteUrl}/og-blogs.png`], // Specific OG for blogs page
    },
    twitter: {
        title: "FocusFlow Blog: Tips for Better Focus & Study",
        description: "Read our latest articles on productivity, exam prep, and achieving your goals with FocusFlow.",
        images: [`${siteUrl}/twitter-blogs.png`], // Specific Twitter card for blogs page
    },
    alternates: {
        canonical: `${siteUrl}/blogs`,
    },
  };
}

export default function BlogsPageContainer() { 
  return <BlogsClient />;
}
