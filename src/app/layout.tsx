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
  title: "Shashank Shekhar Singh — ML Engineer & Open Source Developer",
  description:
    "Portfolio of Shashank Shekhar Singh — 4th year B.Tech at IIT (BHU) Varanasi. ML Engineer, GSoC contributor, open-source builder with 3K+ GitHub stars.",
  keywords: [
    "Shashank Shekhar Singh",
    "IIT BHU",
    "Machine Learning",
    "NLP",
    "GSoC",
    "Open Source",
    "Portfolio",
    "CodeGraphContext",
  ],
  openGraph: {
    title: "Shashank Shekhar Singh — ML Engineer & Open Source Developer",
    description:
      "ML Engineer at the intersection of NLP, Computer Vision, and Open Source. GSoC '24 '25 | LFX '24 | AmEx '25.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} antialiased dark`}>
      <body className="min-h-screen bg-background text-foreground">{children}</body>
    </html>
  );
}
