
import FocusFlowApp from "@/components/focus-flow/FocusFlowApp";
import type { Metadata } from 'next';
import Script from 'next/script';

const siteUrl = 'https://achievewithfocus.com';

export const metadata: Metadata = {
  title: 'FocusFlow: AI Study App for JEE, NEET, SAT & More',
  description: "Boost productivity with FocusFlow's AI assistant, PDF quiz generator, and focus timer. Perfect for JEE, NEET, SAT, UPSC exam preparation.",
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
    title: 'FocusFlow: AI Study App for JEE, NEET, SAT & More',
    description: "Boost productivity with FocusFlow's AI assistant, PDF quiz generator, and focus timer. Perfect for JEE, NEET, SAT, UPSC exam preparation.",
    url: siteUrl,
    images: [`${siteUrl}/og-focusflow-main.png`], // Specific OG for homepage
  },
  twitter: {
    title: 'FocusFlow: AI Study App for JEE, NEET, SAT & More',
    description: "Boost productivity with FocusFlow's AI assistant, PDF quiz generator, and focus timer. Perfect for JEE, NEET, SAT, UPSC exam preparation.",
    images: [`${siteUrl}/twitter-focusflow-main.png`], // Specific Twitter card for homepage
  },
  alternates: {
    canonical: siteUrl,
  },
};

export default function HomePage() {
  const softwareAppSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "FocusFlow",
    "operatingSystem": "Web",
    "applicationCategory": "EducationalApplication",
    "offers": {
      "@type": "Offer",
      "price": "0.00",
      "priceCurrency": "USD"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.8",
      "reviewCount": "500"
    },
    "description": "FocusFlow is an AI-driven productivity app with a focus timer, immersive themes, and study tools designed to help users minimize distractions and achieve their goals efficiently.",
    "url": siteUrl,
    "keywords": "productivity, focus, study, time management, AI assistant, Pomodoro timer"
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
