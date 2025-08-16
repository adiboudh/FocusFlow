
import type { Metadata } from 'next';
import StudyMaterialClient from './StudyMaterialClient'; 

const siteUrl = 'https://achievewithfocus.com';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Study Material & Exam Prep Resources | FocusFlow",
    description: "Access curated study materials, syllabus, and resources for major global exams like JEE, NEET, UPSC, SAT, ACT, Gaokao, Abitur, A-Levels, and more. Boost your learning with FocusFlow!",
    keywords: [
        "study material", "exam preparation", "JEE syllabus", "NEET resources", "SAT prep", "Gaokao guide",
        "ACT study guides", "UPSC materials", "A-Levels revision", "Abitur prep", "competitive exam tips", 
        "student resources", "FocusFlow study aids", "free study material", "download study notes"
    ],
     openGraph: {
        title: "FocusFlow Study Materials & Resources",
        description: "Find curated study guides, syllabus, and prep resources for various competitive exams on FocusFlow.",
        url: `${siteUrl}/study-material`,
        images: [`${siteUrl}/og-study-material.png`], // Specific OG for study material page
    },
    twitter: {
        title: "FocusFlow Study Material Hub",
        description: "Your go-to place for exam preparation materials and study resources.",
        images: [`${siteUrl}/twitter-study-material.png`], // Specific Twitter card
    },
    alternates: {
        canonical: `${siteUrl}/study-material`,
    },
  };
}

export default function StudyMaterialPage() {
  return <StudyMaterialClient />;
}
