import './globals.css';
import type { Metadata } from 'next';
import { LanguageProvider } from '@/context/LanguageContext';
import SmoothScroll from '@/components/SmoothScroll';
import Navbar from '@/components/Navbar';

export const metadata: Metadata = {
  title: 'Akhilesh Yadav | Official Visionary Portal',
  description: 'The official digital experience of Akhilesh Yadav and the Samajwadi Party. Building a progressive Uttar Pradesh through PDA.',
  keywords: 'Akhilesh Yadav, Samajwadi Party, PDA, UP Development, Socialism, Progress, Uttar Pradesh, Politics, Development, Infrastructure',
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
  openGraph: {
    title: 'Akhilesh Yadav | Official Visionary Portal',
    description: 'The official digital experience of Akhilesh Yadav and the Samajwadi Party. Building a progressive Uttar Pradesh through PDA.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Akhilesh Yadav | Official Visionary Portal',
    description: 'The official digital experience of Akhilesh Yadav and the Samajwadi Party.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="hi">
      <body className="antialiased">
        <LanguageProvider>
          <SmoothScroll>
            <Navbar />
            {children}
          </SmoothScroll>
        </LanguageProvider>
      </body>
    </html>
  );
}
