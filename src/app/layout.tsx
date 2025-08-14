
import type {Metadata, Viewport} from 'next';
import Script from 'next/script'; // Import Script component
import { Roboto_Slab } from 'next/font/google';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from '@/contexts/ThemeContext';
import { AuthProvider } from '@/contexts/AuthContext'; // Import AuthProvider

const robotoSlab = Roboto_Slab({
  variable: '--font-roboto-slab',
  subsets: ['latin'],
  weight: ['400', '700', '900'],
});

const siteUrl = 'https://achievewithfocus.com';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'FocusFlow: Boost Productivity & Exam Focus | AchieveWithFocus.com',
    template: '%s | FocusFlow - AchieveWithFocus.com',
  },
  description: 'Master focus with FocusFlow! Your ultimate productivity app with study timer, AI assistant, PDF/YouTube integration, and quiz generator for students preparing for JEE, NEET, SAT, ACT, UPSC, A-Levels, and more. Achieve your academic and work goals!',
  keywords: "FocusFlow, productivity app, exam focus, study timer, JEE, NEET, SAT, ACT, UPSC, A-Levels, GMAT, GRE, MCAT, ENEM, time management, study hacks, mindfulness for focus, achieve daily goals, achievewithfocus.com, productivity strategies, how to stay focused, goal-setting techniques, time management tips, achieve daily goals, mindfulness for focus, JEE/NEET study focus tips, UPSC productivity strategies, CBSE exam time management, SAT/ACT study hacks, GRE/GMAT focus techniques, College exam productivity, A-Levels study strategies, GCSE revision focus tips, UKCAT exam preparation, MCAT study plan, Canadian university exam tips, IELTS focus strategies, ENEM study techniques, How to avoid distractions while studying, Best productivity apps for students",
  applicationName: 'FocusFlow',
  authors: [{ name: 'FocusFlow Team', url: siteUrl }],
  creator: 'FocusFlow Team',
  publisher: 'FocusFlow',
  category: 'Productivity',
  openGraph: {
    title: 'FocusFlow: Boost Productivity & Exam Focus',
    description: 'Master focus with FocusFlow! Your ultimate productivity app for students and professionals.',
    url: siteUrl,
    siteName: 'FocusFlow',
    images: [
      {
        url: `${siteUrl}/og-image.png`, // Replace with your actual OG image URL
        width: 1200,
        height: 630,
        alt: 'FocusFlow App Interface',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FocusFlow: Boost Productivity & Exam Focus',
    description: 'Master focus with FocusFlow! Your ultimate productivity app for students and professionals.',
    // site: '@yourtwitterhandle', // Replace with your Twitter handle
    // creator: '@creatorhandle', // Replace with creator's Twitter handle
    images: [`${siteUrl}/twitter-image.png`], // Replace with your actual Twitter image URL
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  // icons: { // Add favicon links here if you have them
  //   icon: '/favicon.ico',
  //   apple: '/apple-touch-icon.png',
  // },
};

export const viewport: Viewport = {
  themeColor: [ // Matches the default theme primary color for address bar styling
    { media: '(prefers-color-scheme: light)', color: '#00ffff' }, // Cyan
    { media: '(prefers-color-scheme: dark)', color: '#00ffff' }, // Cyan
  ],
  colorScheme: 'dark light', // Supports both dark and light modes if system dictates
};


const GA_MEASUREMENT_ID = 'G-X7BWBJ2NZ2'; // Your Measurement ID

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "name": "FocusFlow",
        "url": siteUrl,
        "logo": `${siteUrl}/focusflow-logo.png`,
        "sameAs": [
          "https://www.facebook.com/FocusFlowApp",
          "https://www.twitter.com/FocusFlowApp",
          "https://www.linkedin.com/company/FocusFlowApp"
        ]
      },
      {
        "@type": "WebSite",
        "url": siteUrl,
        "name": "FocusFlow",
        "description": "Master focus with FocusFlow! Your ultimate productivity app with a study timer, AI assistant, and integrated learning tools.",
        "publisher": { "@type": "Organization", "name": "FocusFlow" },
        "inLanguage": "en-US"
      }
    ]
  };


  return (
    <html lang="en" suppressHydrationWarning>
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <link rel="alternate" hrefLang="x-default" href={siteUrl} />
        <link rel="alternate" hrefLang="en" href={siteUrl} />
        <link rel="alternate" hrefLang="en-US" href={siteUrl} />
        <link rel="alternate" hrefLang="en-GB" href={siteUrl} />
      </head>
      <body className={`${robotoSlab.variable} antialiased`}>
        <ThemeProvider>
          <AuthProvider>
            {children}
            <Toaster />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
