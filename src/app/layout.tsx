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
  title: "Shashank Shekhar Singh — Research Scientist at American Express",
  description:
    "Shashank Shekhar Singh researches voice-agent evaluation and foundation models at American Express. Creator of CodeGraphContext and sktime-mcp, and GSoC mentor at HumanAI.",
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
    title: "Shashank Shekhar Singh — Research Scientist at American Express",
    description:
      "Voice-agent evaluation at American Express, graph-based code search with CodeGraphContext, and time-series forecasting with sktime.",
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
