
import type { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Zen Garden | FocusFlow Visualizations",
    description: "Find your calm in this interactive 3D Zen Garden. A perfect, peaceful study break experience from FocusFlow.",
  };
}

export default function ZenGardenPage() {
  return (
     <div className="w-screen h-screen overflow-hidden">
        <iframe
            src="/ZenGarden.html"
            title="Zen Garden Visualization"
            className="w-full h-full border-none"
        />
    </div>
  );
}
