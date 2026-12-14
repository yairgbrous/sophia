import type { Metadata } from "next";
import "./globals.css";
import { AppProvider } from "@/lib/i18n";
import Nav from "@/components/Nav";
import PageTransition from "@/components/PageTransition";

const BASE = "https://sophia-pied-pi.vercel.app";

export const metadata: Metadata = {
  title: { default: "Sophia — Philosophy for Every Level", template: "%s — Sophia" },
  description:
    "Learn and teach philosophy across Jewish, Greek, modern, and world traditions. Bilingual English and Hebrew. Switch between learner and teacher mode on every lesson.",
  metadataBase: new URL(BASE),
  openGraph: {
    siteName: "Sophia",
    type: "website",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col"
        style={{ background: "var(--bg-primary)", transition: "background 0.3s ease" }}
      >
        <AppProvider>
          <Nav />
          <main className="flex-1">
            <PageTransition>{children}</PageTransition>
          </main>
        </AppProvider>
      </body>
    </html>
  );
}
