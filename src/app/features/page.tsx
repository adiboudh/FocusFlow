
import type { Metadata } from 'next';
import FeaturesClient from './FeaturesClient';

const siteUrl = 'https://achievewithfocus.com';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "FocusFlow Features: AI Study Assistant, PDF Quiz Generator & More",
    description: "Explore FocusFlow's advanced features: AI study assistant, PDF quiz generator, immersive themes, integrated PDF/YouTube viewers, and a Pomodoro focus timer for enhanced study & productivity.",
    keywords: [
        "FocusFlow features", "AI study app", "PDF quiz generator", "productivity tools", 
        "focus timer app", "Pomodoro technique app", "exam preparation app", "student productivity", 
        "work focus app", "achievewithfocus.com", "distraction blocking", "session timer", 
        "AI powered prompts", "screen proctoring", "customizable focus sessions"
    ],
    openGraph: {
        title: "FocusFlow Features: AI-Powered Tools for Peak Productivity",
        description: "Discover tools like our AI study assistant, PDF quiz generator, immersive themes, and more in FocusFlow.",
        url: `${siteUrl}/features`,
        images: [`${siteUrl}/og-features.png`], // Specific OG for features page
    },
    twitter: {
        title: "FocusFlow Features: AI Assistant, Quizzes & More!",
        description: "Explore the powerful features of FocusFlow designed to boost your concentration and productivity.",
        images: [`${siteUrl}/twitter-features.png`], // Specific Twitter card for features page
    },
    alternates: {
        canonical: `${siteUrl}/features`,
    },
  };
}

export default function FeaturesPage() {
  return <FeaturesClient />;
}
