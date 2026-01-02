import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Germanify - Bestehe deine Deutschprüfung',
  description: 'Die komplette Plattform für deine Prüfungsvorbereitung (Telc B1/B2/Goethe).',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" suppressHydrationWarning>
      <body className={`${inter.className} bg-grid min-h-screen antialiased`}>
        {children}
      </body>
    </html>
  );
}
