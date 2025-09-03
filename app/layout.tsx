import './globals.css';
import { Providers } from './providers';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'LikeLoot - Tip creators for every like you give',
  description: 'A Farcaster Frame that allows users to tip creators with a simple like action, turning passive engagement into direct revenue.',
  openGraph: {
    title: 'LikeLoot',
    description: 'Tip creators for every like you give',
    images: ['/og-image.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen gradient-bg">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
