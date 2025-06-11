
import type { Metadata } from 'next';
import StudyMaterialClient from './StudyMaterialClient'; 

const siteUrl = 'https://achievewithfocus.com';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Study Materials & Exam Prep Resources", // Template will add brand
    description: "Access curated study materials and exam preparation resources for JEE, NEET, UPSC, SAT, ACT, A-Levels, and other competitive exams. Boost your learning with FocusFlow! Content coming soon.",
    keywords: [
        "study material", "exam preparation", "JEE notes", "NEET resources", "SAT prep", 
        "ACT study guides", "UPSC materials", "A-Levels revision", "competitive exam tips", 
        "student resources", "FocusFlow study aids", "free study material", "download study notes"
    ],
     openGraph: {
        title: "FocusFlow Study Materials & Resources",
        description: "Find study aids, notes, and prep resources for various exams on FocusFlow.",
        url: `${siteUrl}/study-material`,
        images: [`${siteUrl}/og-study-material.png`], // Specific OG for study material page
    },
    twitter: {
        title: "FocusFlow Study Material Hub",
        description: "Your go-to place for exam preparation materials and study resources. Coming soon!",
        images: [`${siteUrl}/twitter-study-material.png`], // Specific Twitter card
    },
  };
}

export default function StudyMaterialPage() {
  return <StudyMaterialClient />;
}
