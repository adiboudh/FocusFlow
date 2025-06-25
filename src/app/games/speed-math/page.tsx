
import type { Metadata } from 'next';
import SpeedMathChallenge from './SpeedMathChallenge';

const siteUrl = 'https://achievewithfocus.com';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Speed Math Challenge | FocusFlow Games",
    description: "Boost your calculation speed and mental agility with the Speed Math Challenge. A fun brain game on FocusFlow.",
    keywords: [
        "speed math game", "math challenge", "arithmetic game", "brain training", "FocusFlow"
    ],
     openGraph: {
        title: "Speed Math Challenge on FocusFlow",
        description: "How fast can you calculate? Test your skills now.",
        url: `${siteUrl}/games/speed-math`,
        images: [`${siteUrl}/og-speed-math.png`],
    },
  };
}

export default function SpeedMathPage() {
  return <SpeedMathChallenge />;
}
