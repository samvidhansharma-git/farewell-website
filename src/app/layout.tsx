import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'For My Akka',
  description: 'A heartfelt farewell message',
  viewport: 'width=device-width, initial-scale=1',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-midnight text-slate-100">{children}</body>
    </html>
  );
}
