import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ 
  subsets: ["latin"],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: "NextJS Todo App - Modern Task Management",
  description: "A professional todo application built with Next.js 14, TypeScript, and Tailwind CSS. Showcasing modern React patterns, API routes, and responsive design.",
  keywords: ["nextjs", "react", "typescript", "tailwind", "todo", "task management", "full-stack"],
  authors: [{ name: "Next.js Developer" }],
  creator: "Next.js Todo App",
  openGraph: {
    title: "NextJS Todo App - Modern Task Management",
    description: "A professional todo application showcasing Next.js fundamentals and modern development practices.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "NextJS Todo App",
    description: "Modern task management with Next.js 14",
  },
  viewport: "width=device-width, initial-scale=1",
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}
