
import type { Metadata } from 'next';
import CircleMemoryChallenge from './CircleMemoryChallenge';

const siteUrl = 'https://achievewithfocus.com';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Circle Memory Challenge | FocusFlow Games",
    description: "Test and improve your short-term memory with the Circle Memory Challenge. A fun brain game on FocusFlow.",
    keywords: [
        "memory game", "simon says", "brain training", "cognitive game", "focus game", "FocusFlow"
    ],
     openGraph: {
        title: "Circle Memory Challenge on FocusFlow",
        description: "How good is your memory? Test your skills now with this fun game.",
        url: `${siteUrl}/games/circle-memory`,
        images: [`${siteUrl}/og-circle-memory.png`],
    },
  };
}

export default function CircleMemoryPage() {
  return <CircleMemoryChallenge />;
}
