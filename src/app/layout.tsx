import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Abhishek Shastri - Senior Frontend Engineer",
  description: "Senior frontend engineer with 7+ years of experience in React and TypeScript, working on payments, real-time data and shared component libraries.",
  keywords: "Senior Frontend Engineer, React, Next.js, Svelte, TypeScript, Payments, Design Systems, Web Performance",
  authors: [{ name: "Abhishek Shastri" }],
  openGraph: {
    title: "Abhishek Shastri - Senior Frontend Engineer",
    description: "Senior frontend engineer working on payments, real-time data and shared component libraries.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
