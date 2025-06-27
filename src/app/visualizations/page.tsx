
import type { Metadata } from 'next';
import VisualizationsClient from './VisualizationsClient';

const siteUrl = 'https://achievewithfocus.com';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Interactive Visualizations | FocusFlow",
    description: "Take a break with interactive experiences. Explore a 3D solar system, find calm in a Zen Garden, or immerse yourself in a futuristic data stream. Unique tools from FocusFlow.",
    keywords: [
        "interactive learning", "3d visualization", "zen garden online", "solar system model", "study break ideas", "FocusFlow experiences"
    ],
     openGraph: {
        title: "Interactive Visualizations by FocusFlow",
        description: "Engaging 3D experiences designed for focus and relaxation.",
        url: `${siteUrl}/visualizations`,
        images: [`${siteUrl}/og-visualizations.png`],
    },
  };
}

export default function VisualizationsPage() {
  return <VisualizationsClient />;
}
