import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "24/7 Manhattan Plumbing NYC | Emergency Plumbers Open 24 Hours — (646) 543-5763",
  description:
    "24/7 Manhattan Plumbing NYC — emergency plumbers open 24 hours, 7 days a week. Drain & sewer cleaning, plumbing repairs for residential, commercial & industrial. Call (646) 543-5763.",
  keywords: [
    "Manhattan plumber",
    "24 hour plumber NYC",
    "emergency plumber Manhattan",
    "sewer cleaning NYC",
    "drain cleaning Manhattan",
    "commercial plumber NYC",
  ],
  openGraph: {
    title: "24/7 Manhattan Plumbing NYC | Emergency Plumbers Open 24 Hours",
    description:
      "Around-the-clock emergency plumbing in Manhattan. Drain & sewer cleaning and repairs for homes, businesses & industrial properties.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable}`}>
      <body>{children}</body>
    </html>
  );
}
