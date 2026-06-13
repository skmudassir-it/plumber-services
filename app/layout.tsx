import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "FlowRight Plumbing — Expert Plumbers You Can Trust",
    template: "%s | FlowRight Plumbing",
  },
  description:
    "Professional plumbing services for residential and commercial properties. 24/7 emergency service, drain cleaning, water heater repair, leak detection & more. Licensed & insured.",
  keywords: [
    "plumber",
    "plumbing services",
    "emergency plumber",
    "drain cleaning",
    "water heater repair",
    "leak detection",
    "pipe repair",
    "commercial plumbing",
  ],
  icons: {
    icon: "/favicon.ico",
    apple: "/images/logo.png",
  },
  openGraph: {
    title: "FlowRight Plumbing — Expert Plumbers You Can Trust",
    description:
      "Professional plumbing services for residential and commercial properties. Available 24/7.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
