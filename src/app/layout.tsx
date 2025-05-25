import type {Metadata} from 'next';
import { Roboto_Slab } from 'next/font/google'; // Changed from Orbitron
import './globals.css';
import { Toaster } from "@/components/ui/toaster"

const robotoSlab = Roboto_Slab({ // Changed from orbitron
  variable: '--font-roboto-slab', // Changed variable name
  subsets: ['latin'],
  weight: ['400', '700', '900'], // Common weights, adjust if needed
});

export const metadata: Metadata = {
  title: 'FocusFlow - Neural Enhancement Suite',
  description: 'Enhance your productivity with FocusFlow.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${robotoSlab.variable} antialiased`}> {/* Changed to robotoSlab.variable */}
        {children}
        <Toaster />
      </body>
    </html>
  );
}
