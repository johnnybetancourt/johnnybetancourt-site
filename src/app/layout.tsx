import type { Metadata } from "next";
import { EB_Garamond } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const garamond = EB_Garamond({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "johnny betancourt",
  description: "personal site of johnny betancourt",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={garamond.variable}>
      <body>
        <div className="max-w-2xl mx-auto px-6 py-10 min-h-screen flex flex-col">
          <header className="mb-16">
            <nav className="flex gap-6 text-sm">
              <Link href="/" className="inline-link">home</Link>
              <Link href="/meet" className="inline-link">meet</Link>
              <Link href="/thoughts" className="inline-link">thoughts</Link>
              <Link href="/transformation" className="inline-link">transformation</Link>
              <Link href="/projects" className="inline-link">projects</Link>
            </nav>
          </header>
          <main className="flex-1">{children}</main>
          <footer className="mt-24 pt-6 border-t border-black/10 text-sm" style={{ color: "var(--color-muted)" }}>
            <div className="flex flex-wrap gap-x-4 gap-y-2">
              <span>johnny betancourt</span>
              <a href="mailto:iamjohnnybetancourt@gmail.com" className="inline-link">email</a>
              <a href="https://x.com/jony_bee" target="_blank" rel="noopener noreferrer" className="inline-link">x</a>
              <a href="https://www.instagram.com/jony_bee/" target="_blank" rel="noopener noreferrer" className="inline-link">instagram</a>
              <a href="https://www.linkedin.com/in/johnnybetancourt/" target="_blank" rel="noopener noreferrer" className="inline-link">linkedin</a>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}