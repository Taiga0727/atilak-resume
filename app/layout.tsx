import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import { person } from "@/content/profile";
import "./globals.css";
import styles from "./layout.module.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL("https://atilak-resume.vercel.app"),
  title: { default: `${person.name}, computer vision and 3D scans`, template: `%s | ${person.name}` },
  description: person.description,
  openGraph: { siteName: person.name, type: "website" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#010102" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={inter.variable}>
      <body>
        <a className="button skip" href="#main">Skip to content</a>
        <header className={styles.header}>
          <nav className={`wrap ${styles.nav}`} aria-label="Main">
            <Link className={styles.name} href="/">{person.name}</Link>
            <Link className={styles.item} href="/#work">Work</Link>
            <Link className={styles.item} href="/#about">About</Link>
            <Link className={styles.item} href="/#contact">Contact</Link>
          </nav>
        </header>
        <main id="main">{children}</main>
        <footer id="contact" className={styles.footer}>
          <div className={`wrap ${styles.contact}`}>
            <div>
              <h2>Get in touch</h2>
              <p>I&apos;m looking for an internship in AI or computer vision.</p>
            </div>
            <div className={styles.actions}>
              <a className="button primary" href={`mailto:${person.email}`}>{person.email}</a>
              <a className="button" href={person.resume} target="_blank">Résumé (PDF)</a>
              <a className="button" href={person.linkedin}>LinkedIn</a>
              <a className="button" href={person.github}>GitHub</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
