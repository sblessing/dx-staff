/**
 * DXF brand typefaces — Space Grotesk (display/headings) + Inter (body) +
 * JetBrains Mono (code). Source: DXF Brand Guidelines v1.0 (DXF-19).
 */
import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google';

export const fontDisplay = Space_Grotesk({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-display',
  weight: ['600', '700'],
});

export const fontSans = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
  weight: ['400', '500', '600'],
});

export const fontMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-mono',
  weight: ['400', '500'],
});
