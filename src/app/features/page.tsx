
// src/app/features/page.tsx (Server Component)
import type { Metadata } from 'next';
import FeaturesClient from './FeaturesClient'; // Ensure this path is correct

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "FocusFlow Features: Timer, PDF Viewer, AI Chat & More | AchieveWithFocus.com",
    description: "Explore FocusFlow's advanced features: distraction-free focus timer, immersive themes, integrated PDF/YouTube viewers, Gemini AI chat, and a powerful quiz generator for enhanced study & productivity. Targetting students in India (JEE, NEET, UPSC), USA (SAT, ACT, GRE), UK (A-Levels, GCSE), Canada (MCAT), and Brazil (ENEM).",
    keywords: "FocusFlow features, productivity tools, focus timer app, AI study assistant, PDF viewer for study, YouTube study tool, immersive study themes, quiz generator, exam preparation app, student productivity, work focus app, achievewithfocus.com, best productivity apps for students, study schedule for competitive exams, mindfulness for exam stress relief, last-minute exam preparation tips, JEE/NEET study focus tips, UPSC productivity strategies, CBSE exam time management, SAT/ACT study hacks, GRE/GMAT focus techniques, College exam productivity, A-Levels study strategies, GCSE revision focus tips, UKCAT exam preparation, MCAT study plan, Canadian university exam tips, IELTS focus strategies, ENEM study techniques, Vestibular productivity hacks, Brazilian exam focus tips, How to avoid distractions while studying",
  };
}

export default function FeaturesPage() {
  return <FeaturesClient />;
}
