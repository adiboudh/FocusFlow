
// src/app/study-material/page.tsx (Server Component)
import type { Metadata } from 'next';
import StudyMaterialClient from './StudyMaterialClient'; // Ensure this path is correct

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Study Materials & Exam Prep Resources | AchieveWithFocus.com",
    description: "Access curated study materials and exam preparation resources for JEE, NEET, UPSC, SAT, ACT, A-Levels, and other competitive exams. Boost your learning with FocusFlow! Content coming soon.",
    keywords: "study material, exam preparation, JEE notes, NEET resources, SAT prep, ACT study guides, UPSC materials, A-Levels revision, competitive exam tips, student resources, FocusFlow study aids, how to avoid distractions while studying, best productivity apps for students, study schedule for competitive exams, mindfulness for exam stress relief, last-minute exam preparation tips",
  };
}

export default function StudyMaterialPage() {
  return <StudyMaterialClient />;
}
