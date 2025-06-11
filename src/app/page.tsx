
import FocusFlowApp from "@/components/focus-flow/FocusFlowApp";
import type { Metadata } from 'next';
import Script from 'next/script';

const siteUrl = 'https://achievewithfocus.com';

export const metadata: Metadata = {
  title: 'FocusFlow: Boost Productivity & Exam Focus | AchieveWithFocus.com',
  description: "Master focus with FocusFlow! Your ultimate productivity app with study timer, AI assistant, PDF/YouTube integration, and quiz generator for students preparing for JEE, NEET, SAT, ACT, UPSC, A-Levels, and more. Achieve your academic and work goals!",
  keywords: [
    // Core
    "FocusFlow", "productivity app", "exam focus", "study timer", "AI assistant", 
    "PDF viewer", "YouTube integration", "quiz generator", "achieve goals", 
    "time management", "study hacks", "mindfulness for focus", "how to stay focused",
    "achievewithfocus.com", "productivity strategies", "goal-setting techniques",
    "time management tips", "best productivity apps for students", "how to avoid distractions while studying",
    // Exams - India
    "JEE", "NEET", "UPSC", "CBSE exam time management", "JEE focus tips", "NEET preparation", "UPSC study strategies",
    // Exams - US/UK/Canada
    "SAT", "ACT", "A-Levels", "GCSE", "GMAT", "GRE", "MCAT", 
    "SAT study hacks", "ACT tips", "A-Levels revision", "GCSE focus", "College exam productivity",
    "UKCAT exam preparation", "MCAT study plan", "IELTS focus strategies",
    // Exams - Brazil
    "ENEM", "Vestibular productivity hacks", "Brazilian exam focus tips",
    // General
    "student productivity", "work focus app", "deep work app"
  ],
  openGraph: {
    title: 'FocusFlow: Boost Productivity & Exam Focus | AchieveWithFocus.com',
    description: "Master focus with FocusFlow! Your ultimate productivity app for students and professionals.",
    url: siteUrl,
    images: [`${siteUrl}/og-focusflow-main.png`], // Specific OG for homepage
  },
  twitter: {
    title: 'FocusFlow: Boost Productivity & Exam Focus | AchieveWithFocus.com',
    description: "Master focus with FocusFlow! Your ultimate productivity app for students and professionals.",
    images: [`${siteUrl}/twitter-focusflow-main.png`], // Specific Twitter card for homepage
  },
};

export default function HomePage() {
  const softwareAppSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "FocusFlow",
    "operatingSystem": "Web", // Or "Windows, macOS, Linux, Android, iOS, Web" if applicable
    "applicationCategory": "ProductivityApplication",
    "offers": {
      "@type": "Offer",
      "price": "0.00", // Assuming free or freemium
      "priceCurrency": "USD"
    },
    "aggregateRating": { // Placeholder: Update with real data
      "@type": "AggregateRating",
      "ratingValue": "4.7",
      "reviewCount": "250"
    },
    "description": "FocusFlow is an AI-driven productivity app with a focus timer, immersive themes, and study tools designed to help users minimize distractions and achieve their goals efficiently.",
    "url": siteUrl,
    "keywords": "productivity, focus, study, time management, AI assistant, Pomodoro timer" // Relevant keywords
  };

  return (
    <>
      <Script
        id="software-app-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareAppSchema) }}
      />
      <FocusFlowApp />
    </>
  );
}
