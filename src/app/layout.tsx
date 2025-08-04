import type { Metadata } from "next";
import "./globals.css";
import { EnhancedNavbar, Footer } from "@/components/layout";
import ClientScripts from "@/components/providers/ClientScripts";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { AuthProvider } from "@/contexts/AuthContext";
import FloatingThemeToggle from "@/components/ui/FloatingThemeToggle";
import { SupabaseGuard } from "@/components/common";

export const metadata: Metadata = {
  title: {
    default: "CS Academy - Premier Computer Science Education",
    template: "%s | CS Academy"
  },
  description: "Join CS Academy for world-class computer science education. Learn programming, web development, data science, machine learning, and more with expert instructors.",
  keywords: [
    "computer science",
    "programming",
    "web development",
    "data science",
    "machine learning",
    "software engineering",
    "coding bootcamp",
    "tech education",
    "CS courses",
    "online learning"
  ],
  authors: [{ name: "CS Academy" }],
  creator: "CS Academy",
  publisher: "CS Academy",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://csacademy.pk'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://csacademy.pk',
    title: 'CS Academy - Premier Computer Science Education',
    description: 'Join CS Academy for world-class computer science education. Learn programming, web development, data science, and more.',
    siteName: 'CS Academy',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'CS Academy - Computer Science Education',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CS Academy - Premier Computer Science Education',
    description: 'Join CS Academy for world-class computer science education.',
    images: ['/og-image.jpg'],
    creator: '@csacademy',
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
  verification: {
    google: 'your-google-verification-code',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#0f172a" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
      </head>
      <body
        className="font-sans antialiased min-h-screen transition-colors duration-300 bg-white dark:bg-slate-950 text-gray-900 dark:text-white"
      >
        <ThemeProvider>
          <AuthProvider>
            <SupabaseGuard>
              <div className="flex flex-col min-h-screen">
                <EnhancedNavbar />
                
                <main className="flex-1">
                  {children}
                </main>
                
                <Footer />
              </div>
            </SupabaseGuard>
            
            {/* Client-side enhancements */}
            <ClientScripts />
            
            {/* Loading indicator for better UX */}
            <div id="loading-indicator" className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-500 to-blue-500 transform scale-x-0 transition-transform duration-300 z-50"></div>
            
            {/* Scroll to top button */}
            <button
              id="scroll-to-top"
              className="fixed bottom-6 left-6 bg-teal-600 hover:bg-teal-700 text-white p-3 rounded-full shadow-lg transition-all duration-300 opacity-0 pointer-events-none z-40"
              aria-label="Scroll to top"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
              </svg>
            </button>
          </AuthProvider>
          
          {/* Floating Theme Toggle - needs to be inside ThemeProvider */}
          <FloatingThemeToggle />
        </ThemeProvider>
      </body>
    </html>
  );
}
