import type {Metadata} from 'next';
import { Orbitron } from 'next/font/google'; // Changed from Geist
import './globals.css';
import { Toaster } from "@/components/ui/toaster"

const orbitron = Orbitron({
  variable: '--font-orbitron',
  subsets: ['latin'],
  weight: ['400', '700', '900'], // Added weights based on user CSS
});

export const metadata: Metadata = {
  title: 'FocusFlow - Neural Enhancement Suite', // Updated title
  description: 'Enhance your productivity with FocusFlow.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${orbitron.variable} antialiased`}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
