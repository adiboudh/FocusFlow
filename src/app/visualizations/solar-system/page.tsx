
import type { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Solar System Voyage | FocusFlow Visualizations",
    description: "Explore an interactive 3D model of the solar system. An educational and inspiring study break from FocusFlow.",
  };
}

export default function SolarSystemPage() {
  return (
     <div className="w-screen h-screen overflow-hidden">
        <iframe
            src="/SolarSystem.html"
            title="Solar System Visualization"
            className="w-full h-full border-none"
        />
    </div>
  );
}
