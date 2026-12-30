import type { Metadata } from 'next';
import { Orbitron, Rajdhani, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const orbitron = Orbitron({ subsets: ['latin'], variable: '--font-orbitron', display: 'swap' });
const rajdhani = Rajdhani({ subsets: ['latin'], weight: ['300', '400', '500', '600', '700'], variable: '--font-rajdhani', display: 'swap' });
const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains', display: 'swap' });

export const metadata: Metadata = {
  title: 'COSMOGENESIS — The Origins of Space, Time & the Universe',
  description:
    'An immersive astrophysics exploration platform: the Big Bang, a cosmic encyclopedia, black holes, scientific research, space missions, and an interactive 3D universe.',
  keywords: ['astrophysics', 'cosmology', 'Big Bang', 'black holes', 'NASA', 'universe'],
  openGraph: {
    title: 'COSMOGENESIS',
    description: 'The Origins of Space, Time & the Universe — an interactive observatory.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${orbitron.variable} ${rajdhani.variable} ${jetbrains.variable}`}>
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
