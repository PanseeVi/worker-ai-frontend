import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Worker AI System',
  description: 'AI-powered content generation and worker automation',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
