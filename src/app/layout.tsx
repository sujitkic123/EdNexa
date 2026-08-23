import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { GoogleAnalytics } from "@next/third-parties/google";
import { GoogleTagManager } from "@next/third-parties/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.ednexa.online"), // Replace with real domain

  title: {
    default: "EdNexa | Career Guidance & Career Map for Students",
    template: "%s | EdNexa",
  },

  description:
    "Discover the right career path with EdNexa. Explore career options, personalized career maps, courses, skills, and step-by-step career roadmaps for students.",

  keywords: [
    "EdNexa",
    "career guidance",
    "career map",
    "career roadmap",
    "career counselling",
    "career options after 10th",
    "career options after 12th",
    "career guidance for students",
    "career path",
    "career planning",
    "student career guidance",
    "career courses",
    "career assessment",
  ],

  authors: [{ name: "EdNexa" }],
  creator: "EdNexa",
  publisher: "EdNexa",

  applicationName: "EdNexa",

  category: "education",

  alternates: {
    canonical: "/",
  },
  

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "EdNexa",
    title: "EdNexa | Find the Right Career Path",
    description:
      "Explore career options, discover your strengths, and get a clear step-by-step roadmap to build your future with EdNexa.",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "EdNexa - Career Guidance for Students",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "EdNexa | Career Guidance & Career Map",
    description:
      "Discover career options and get a personalized roadmap for your future with EdNexa.",
    images: ["/logo.png"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/logo.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#2563eb",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
  lang="en-IN"
  className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
>
   <head>
        <meta name="google-adsense-account" content="ca-pub-8939519810021574"/>
      </head>
  <body className="flex min-h-full flex-col bg-white text-slate-900">

    <main className="flex-1">
      {children}
    </main>
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8939519810021574"
     crossOrigin="anonymous"></script>
  </body>
   <GoogleAnalytics
        gaId="G-XL8GJQ0M08"
      />
       <GoogleTagManager gtmId="GTM-5D93GGS4" />
</html>
  );
}
