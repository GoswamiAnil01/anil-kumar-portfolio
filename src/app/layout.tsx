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
  title: "Anil Kumar — Full Stack Developer | Python, React, Next.js & AI/ML",
  description:
    "Developer portfolio of Anil Kumar — Full Stack Developer building scalable web apps with Python, FastAPI, Django, React, Next.js, TypeScript, and AI/ML integrations.",
  openGraph: {
    title: "Anil Kumar — Full Stack Developer | Python, React, Next.js & AI/ML",
    description:
      "Scalable web apps with Python, React, Next.js, FastAPI, Django, and applied AI/ML integrations. Available 30+ hrs/week · $20/hr · $300 starter package.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Anil Kumar — Full Stack Developer",
    description:
      "Python, FastAPI, Django, React, Next.js, TypeScript & AI/ML developer portfolio.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.getItem('ak-theme')==='light'){document.documentElement.classList.add('light');}}catch(e){}",
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col">{children}</body>
    </html>
  );
}
