import type { Metadata, Viewport } from 'next';
import { Playfair_Display, Cormorant_Garamond, Inter } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-playfair',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FAF7F0' },
    { media: '(prefers-color-scheme: dark)', color: '#FAF7F0' },
  ],
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://your-wedding-domain.com'),
  title: "Roopa & Naveen's Wedding Invitation",
  description: "You are cordially invited to the wedding celebration of Roopa (Alpireddy Roopa) and Naveen (Jorriga Naveen) on December 16, 2026 at Arvapally Purushotham Kalyana Mandapam, Nizamabad.",
  keywords: ['wedding', 'invitation', 'marriage', 'celebration', 'indian wedding', 'Roopa Naveen', 'Nizamabad'],
  authors: [{ name: 'Roopa & Naveen Wedding' }],
  creator: 'Roopa & Naveen Wedding',
  publisher: 'Roopa & Naveen Wedding',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://your-wedding-domain.com',
    title: "Roopa & Naveen's Wedding Invitation",
    description: 'You are cordially invited to the wedding celebration of Roopa and Naveen on December 16, 2026 at Arvapally Purushotham Kalyana Mandapam, Nizamabad.',
    siteName: "Roopa & Naveen's Wedding",
    images: [
      {
        url: '/images/og-image.svg',
        width: 1200,
        height: 630,
        alt: "Roopa & Naveen's Wedding Invitation",
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Roopa & Naveen's Wedding Invitation",
    description: 'You are cordially invited to the wedding celebration.',
    images: ['/images/og-image.svg'],
  },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
  manifest: '/site.webmanifest',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IN" className={`${playfair.variable} ${cormorant.variable} ${inter.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen bg-ivory antialiased">
        {children}
      </body>
    </html>
  );
}