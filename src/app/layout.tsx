import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { SearchProvider } from '@/components/search/SearchProvider';
import { SpatialProvider } from '@/components/spatial/SpatialContext';
import { SpatialAuroraCanvas } from '@/components/spatial/SpatialAuroraCanvas';
import { MagneticCursor } from '@/components/spatial/MagneticCursor';
import { SmoothScrollEngine } from '@/components/spatial/SmoothScrollEngine';
import { VisualThemeProvider } from '@/components/theme/VisualThemeContext';
import { AtmosphericBackdrop } from '@/components/atmospheric/AtmosphericBackdrop';
import { AtmosphericFrame } from '@/components/atmospheric/AtmosphericFrame';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' });

export const metadata: Metadata = {
  title: 'VNIT Academic Hub',
  description:
    'Your complete academic companion for VNIT Nagpur — lectures, notes, and practice for every subject.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="dark" data-visual-theme="spatial-3d" className="dark">
      <body className={`${inter.variable} ${jetbrains.variable} font-sans relative`}>
        <VisualThemeProvider>
          <SpatialProvider>
            <MagneticCursor />
            <SmoothScrollEngine />
            <SpatialAuroraCanvas />
            <AtmosphericBackdrop />
            <AtmosphericFrame />
            <SearchProvider>
              <Navbar />
              <main className="relative z-10 pt-16 min-h-screen bg-transparent">{children}</main>
              <div className="relative z-10">
                <Footer />
              </div>
            </SearchProvider>
          </SpatialProvider>
        </VisualThemeProvider>
      </body>
    </html>
  );
}
