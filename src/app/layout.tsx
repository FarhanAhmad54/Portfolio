import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Farhan Ahmad | Web Designer & Developer",
  description:
    "I Build Fast, Modern Websites for Your Business. Professional web design and development portfolio by Farhan Ahmad.",
  keywords: [
    "Farhan Ahmad",
    "Web Designer",
    "Web Developer",
    "Portfolio",
    "Modern Websites",
    "Fast Websites",
    "Business Websites",
  ],
  authors: [{ name: "Farhan Ahmad" }],
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.png",
  },
  openGraph: {
    title: "Farhan Ahmad | Web Designer & Developer",
    description:
      "I Build Fast, Modern Websites for Your Business. Explore my portfolio of professional web designs.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Farhan Ahmad | Web Designer & Developer",
    description: "I Build Fast, Modern Websites for Your Business.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
