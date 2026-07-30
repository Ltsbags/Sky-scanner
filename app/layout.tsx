import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { generateOrganizationSchema, generateWebSiteSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'SkyScanner — Smart Travel Starts Here | Flight & Hotel Metasearch',
  description: 'SkyScanner is the modern AI-powered travel metasearch engine comparing millions of real-time flight tickets, 5-star hotel deals, and vacation rentals with zero added fees.',
  keywords: ['Flight Search', 'Hotel Metasearch', 'Cheap Flights', 'SkyScanner', 'Smart Travel', 'Airfare Deals', 'AI Trip Planner'],
  authors: [{ name: 'SkyScanner Team' }],
  openGraph: {
    title: 'SkyScanner — Smart Travel Starts Here',
    description: 'Compare millions of real-time airfares and hotel deals across 500+ airlines in milliseconds.',
    url: 'https://skyscanner.com',
    siteName: 'SkyScanner',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=80',
        width: 1200,
        height: 630,
        alt: 'SkyScanner Smart Travel',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SkyScanner — Smart Travel Starts Here',
    description: 'Compare flights, hotels, and vacation deals with transparent AI fare prediction.',
    images: ['https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=80'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const orgSchema = generateOrganizationSchema();
  const siteSchema = generateWebSiteSchema();

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteSchema) }}
        />
      </head>
      <body className="bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 antialiased font-sans transition-colors duration-300 min-h-screen flex flex-col justify-between" suppressHydrationWarning>
        <ThemeProvider>
          <Navbar />
          <main className="flex-1 pt-20">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
