
import type { Metadata } from 'next';
import FeaturesClient from './FeaturesClient';

const siteUrl = 'https://achievewithfocus.com';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "FocusFlow Features: Timer, PDF Viewer, AI Chat & More",
    description: "Explore FocusFlow's advanced features: distraction-free focus timer, immersive themes, integrated PDF/YouTube viewers, Gemini AI chat, and a powerful quiz generator for enhanced study & productivity. Designed for students and professionals worldwide.",
    keywords: [
        "FocusFlow features", "productivity tools", "focus timer app", "AI study assistant", 
        "PDF viewer for study", "YouTube study tool", "immersive study themes", "quiz generator", 
        "exam preparation app", "student productivity", "work focus app", "achievewithfocus.com",
        "distraction blocking", "session timer", "AI powered prompts", "screen proctoring", 
        "notes quiz generator", "customizable focus sessions"
    ],
    openGraph: {
        title: "FocusFlow Features: Enhance Your Productivity",
        description: "Discover tools like AI chat, PDF quiz generator, immersive themes, and more in FocusFlow.",
        url: `${siteUrl}/features`,
        images: [`${siteUrl}/og-features.png`], // Specific OG for features page
    },
    twitter: {
        title: "FocusFlow Features: Timer, AI, Quizzes & More!",
        description: "Explore the powerful features of FocusFlow designed to boost your concentration and productivity.",
        images: [`${siteUrl}/twitter-features.png`], // Specific Twitter card for features page
    },
  };
}

export default function FeaturesPage() {
  return <FeaturesClient />;
}
