import type { Metadata } from 'next';
import Starfield from '@/components/Starfield/Starfield';
import Navbar from '@/components/Navbar';
import { profile } from '@/lib/data';
import './globals.css';

export const metadata: Metadata = {
  title: `${profile.name} — Portfolio`,
  description: profile.tagline,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script
          type="module"
          src="https://unpkg.com/ionicons@7.1.0/dist/ionicons/ionicons.esm.js"
        ></script>
        <script
          noModule
          src="https://unpkg.com/ionicons@7.1.0/dist/ionicons/ionicons.js"
        ></script>
      </head>
      <body>
        <Starfield />
        <Navbar />
        <main className="body">{children}</main>
      </body>
    </html>
  );
}
