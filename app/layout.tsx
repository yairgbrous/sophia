import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";

export const metadata: Metadata = {
  title: "Sophia — Philosophy for Every Level",
  description:
    "Learn and teach philosophy across Jewish, Greek, modern, and world traditions. Switch between learner and teacher mode on every lesson.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col" style={{ background: "var(--bg-primary)" }}>
        <Nav />
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
