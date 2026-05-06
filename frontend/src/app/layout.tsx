import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CupMate — Find Your Coffee Date ☕",
  description:
    "Meet your perfect match over a warm cup. CupMate is the dating app that believes great love stories start with great coffee.",
  keywords: "dating app, coffee date, meet someone, CupMate, find love",
  openGraph: {
    title: "CupMate — Find Your Coffee Date ☕",
    description: "Where great love stories start over great coffee.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
