import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = {
  title: 'Next App',
  description: 'Bootstrapped Next.js 15 app',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="container" style={{ display: 'flex', gap: 16 }}>
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
        </header>
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
