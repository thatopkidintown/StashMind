import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MinuteRead — Micro-Learning Book Insights",
  description:
    "Gamified micro-learning book summary app. Swipe bite-sized Idea Flashcards, pass Checkpoint Quizzes, and build your personal Stash.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#0E0B14",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#0E0B14] text-white selection:bg-violet-400 selection:text-[#0E0B14]">
        {children}
      </body>
    </html>
  );
}
