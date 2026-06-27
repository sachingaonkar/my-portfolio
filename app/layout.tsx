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
  title: "Sachin G Gaonkar | Data Analyst & Full Stack Developer",

  description:
    "Portfolio of Sachin G Gaonkar showcasing Data Analytics, Full Stack Web Development, Flutter Development, AI projects, certifications, internships, and technical skills.",

  keywords: [
    "Sachin G Gaonkar",
    "Data Analyst",
    "Full Stack Developer",
    "Flutter Developer",
    "Portfolio",
    "Next.js",
    "Python",
    "TensorFlow",
    "Machine Learning",
    "Data Analytics",
    "Web Development",
    "Flutter",
  ],

  authors: [
    {
      name: "Sachin G Gaonkar",
    },
  ],

  creator: "Sachin G Gaonkar",

  openGraph: {
    title: "Sachin G Gaonkar | Portfolio",
    description:
      "Explore the portfolio of Sachin G Gaonkar featuring AI, Data Analytics, Flutter, and Web Development projects.",
    url: "https://your-vercel-link.vercel.app", // Replace after deployment
    siteName: "Sachin G Gaonkar Portfolio",
    images: [
      {
        url: "/images/profile.png",
        width: 1200,
        height: 630,
        alt: "Sachin G Gaonkar Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Sachin G Gaonkar | Portfolio",
    description:
      "Data Analyst | Full Stack Developer | Flutter Developer",
    images: ["/images/profile.png"],
  },

  icons: {
    icon: "/favicon.ico",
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
      <body className="min-h-full flex flex-col bg-black text-white">
        {children}
      </body>
    </html>
  );
}