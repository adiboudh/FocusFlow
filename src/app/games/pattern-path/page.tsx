
import type { Metadata } from 'next';
import PatternPathGame from './PatternPathGame';

const siteUrl = 'https://achievewithfocus.com';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Pattern Path Maze | FocusFlow Games",
    description: "Challenge your spatial memory with the Pattern Path Maze. A fun brain game on FocusFlow.",
    keywords: [
        "memory game", "spatial memory", "pattern game", "brain training", "cognitive game", "focus game", "FocusFlow"
    ],
     openGraph: {
        title: "Pattern Path Maze on FocusFlow",
        description: "How good is your spatial memory? Test your skills now with this engaging maze game.",
        url: `${siteUrl}/games/pattern-path`,
        images: [`${siteUrl}/og-pattern-path.png`],
    },
  };
}

export default function PatternPathPage() {
  return <PatternPathGame />;
}
