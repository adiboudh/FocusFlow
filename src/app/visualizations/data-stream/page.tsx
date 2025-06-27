
import type { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Data Stream Nexus | FocusFlow Visualizations",
    description: "Immerse yourself in a futuristic data stream for deep focus. A motivating visualization from FocusFlow.",
  };
}

export default function DataStreamPage() {
  return (
     <div className="w-screen h-screen overflow-hidden">
        <iframe
            src="/DataStream.html"
            title="Data Stream Visualization"
            className="w-full h-full border-none"
        />
    </div>
  );
}
