import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "STM Tracker — Software Testing Methodologies",
  description:
    "A distraction-free study tracker for Software Testing Methodologies (Units 3, 4, 5) with quick access to PDFs, questions, and learning resources.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body className="min-h-screen bg-black text-white font-[family-name:var(--font-inter)]">
        {children}
      </body>
    </html>
  );
}
