
import type { Metadata } from 'next';
import GamesClient from './GamesClient';

const siteUrl = 'https://achievewithfocus.com';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "FocusFlow Mind Arena: Brain Games to Sharpen Your Focus",
    description: "Engage in mind-bending games designed to improve focus, memory, and cognitive speed. Challenge yourself with Speed Math, Circle Memory, and more!",
    keywords: [
        "FocusFlow games", "brain games", "mind games", "cognitive training", "focus games",
        "speed math", "memory challenge", "productivity games"
    ],
     openGraph: {
        title: "FocusFlow Mind Arena: Sharpen Your Mind",
        description: "Challenge yourself with brain games on FocusFlow to boost your cognitive skills.",
        url: `${siteUrl}/games`,
        images: [`${siteUrl}/og-games.png`],
    },
    twitter: {
        title: "FocusFlow Games",
        description: "Play games that make you smarter on FocusFlow.",
        images: [`${siteUrl}/twitter-games.png`],
    },
    alternates: {
        canonical: `${siteUrl}/games`,
    },
  };
}

export default function GamesPageContainer() {
  return <GamesClient />;
}
