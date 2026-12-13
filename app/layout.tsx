import type { Metadata } from "next";
import "./globals.css";
import { AppProvider } from "@/lib/i18n";
import Nav from "@/components/Nav";

export const metadata: Metadata = {
  title: "Sophia — Philosophy for Every Level",
  description:
    "Learn and teach philosophy across Jewish, Greek, modern, and world traditions. Bilingual English and Hebrew. Switch between learner and teacher mode on every lesson.",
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
          <main className="flex-1">{children}</main>
        </AppProvider>
      </body>
    </html>
  );
}
