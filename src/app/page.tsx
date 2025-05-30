
import FocusFlowApp from "@/components/focus-flow/FocusFlowApp";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'FocusFlow: Boost Productivity & Exam Focus | AchieveWithFocus.com',
  description: "Master focus with FocusFlow! Your ultimate productivity app with study timer, AI assistant, PDF/YouTube integration, and quiz generator for students preparing for JEE, NEET, SAT, ACT, UPSC, A-Levels, and more. Achieve your academic and work goals!",
  keywords: "FocusFlow, productivity app, exam focus, study timer, JEE, NEET, SAT, ACT, UPSC, A-Levels, GMAT, GRE, MCAT, ENEM, time management, study hacks, mindfulness for focus, achieve daily goals, achievewithfocus.com, productivity strategies, how to stay focused, goal-setting techniques, time management tips, achieve daily goals, mindfulness for focus, JEE/NEET study focus tips, UPSC productivity strategies, CBSE exam time management, SAT/ACT study hacks, GRE/GMAT focus techniques, College exam productivity, A-Levels study strategies, GCSE revision focus tips, UKCAT exam preparation, MCAT study plan, Canadian university exam tips, IELTS focus strategies, ENEM study techniques, Vestibular productivity hacks, Brazilian exam focus tips, How to avoid distractions while studying, Best productivity apps for students",
};

export default function HomePage() {
  return <FocusFlowApp />;
}
