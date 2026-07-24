import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Providers from "@/components/layout/Providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Catalyst B2B — AI-Powered Learning Platform",
  description:
    "Transform your workforce with AI-driven learning paths, real-time skill tracking, and a platform trusted by Fortune 500 companies worldwide.",
  keywords: [
    "enterprise learning",
    "LMS",
    "corporate training",
    "employee development",
    "AI learning",
    "skills development",
    "Catalyst",
    "B2B learning platform",
  ],
  icons: [
    { rel: "icon", url: "/favicon.svg", type: "image/svg+xml" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-editorial-warm font-sans text-editorial-charcoal antialiased selection:bg-editorial-clay selection:text-editorial-charcoal">
        <Providers>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
