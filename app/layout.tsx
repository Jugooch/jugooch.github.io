import './globals.css';
import type { Metadata } from 'next';
import { Space_Grotesk } from 'next/font/google';
import { profile } from '@/lib/site';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
});

const description =
  'Justice Gooch is a full-stack software engineer and founder of Icarian Software Solutions. Explore ConTrack, Cademio and his work on commerce platforms supporting 100+ storefronts.';

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: {
    default: `${profile.name} | ${profile.role}`,
    template: `%s | ${profile.name}`,
  },
  description,
  openGraph: {
    type: 'website',
    url: profile.siteUrl,
    siteName: profile.name,
    title: `${profile.name} | ${profile.role}`,
    description,
    images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'Justice Gooch, Full-Stack Software Engineer' }],
  },
  twitter: { card: 'summary_large_image' },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
  },
  verification: {
    google: '4kIM1Z8y3MaDEpvM4yhRcxkpteS_VZUy-RWWO659LUk',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" as="image" href="/images/horizon-mobile.webp" media="(max-width: 767px)" fetchPriority="high" />
        <link rel="preload" as="image" href="/images/horizon.webp" media="(min-width: 768px)" fetchPriority="high" />
      </head>
      <body className={`${spaceGrotesk.variable} font-sans antialiased`}>{children}</body>
    </html>
  );
}
