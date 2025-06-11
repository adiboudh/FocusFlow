
import type {Metadata} from 'next';
import Script from 'next/script'; // Import Script component
import { Roboto_Slab } from 'next/font/google';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from '@/contexts/ThemeContext'; // Import ThemeProvider

const robotoSlab = Roboto_Slab({
  variable: '--font-roboto-slab',
  subsets: ['latin'],
  weight: ['400', '700', '900'],
});

export const metadata: Metadata = {
  title: 'FocusFlow - Neural Enhancement Suite',
  description: 'Enhance your productivity with FocusFlow.',
};

const GA_MEASUREMENT_ID = 'G-X7BWBJ2NZ2'; // Your Measurement ID

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning> {/* Added suppressHydrationWarning */}
      <head>
        {/* Google Analytics Gtag Script */}
        <Script
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_MEASUREMENT_ID}', {
                page_path: window.location.pathname,
              });
            `,
          }}
        />
      </head>
      <body className={`${robotoSlab.variable} antialiased`}>
        <ThemeProvider> {/* Wrap children with ThemeProvider */}
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
