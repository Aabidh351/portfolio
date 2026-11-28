
import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});


export const metadata: Metadata = {
  metadataBase: new URL("https://no-one-weld.vercel.app"),

  title: {
    default: "Aabid H. | Full-Stack Developer",
    template: "%s | Aabid H.",
  },

  description:
    "I'm Aabid H., a Full-Stack Developer from Chattogram, Bangladesh. I build modern, responsive web applications using React, Next.js, TypeScript, and Node.js.",

  keywords: [
    "Aabid H.",
    "Full-Stack Developer",
    "Web Developer",
    "React Developer",
    "Next.js Developer",
    "TypeScript Developer",
    "Bangladesh Developer",
  ],

  authors: [{ name: "Aabid H." }],
  creator: "Aabid H.",

  openGraph: {
    title: "Aabid H. | Full-Stack Developer",
    description:
      "Explore my portfolio, projects, skills, and experience as a Full-Stack Developer.",
    url: "/",
    siteName: "Aabid H. Portfolio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Aabidh - Full-Stack Developer",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Aabid H. | Full-Stack Developer",
    description:
      "Explore my portfolio, projects, and skills as a Full-Stack Developer.",
    images: ["/images/og-image.png"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${jetbrainsMono.variable}`}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
