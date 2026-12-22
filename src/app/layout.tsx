import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { STUDIO_CONFIG, isSiteUrlConfigured } from "@/config/studio";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0B0B0D",
  width: "device-width",
  initialScale: 1,
};

const SITE_TITLE =
  "AVORA Creative Digital Studio | Website Development & Digital Design";
const SITE_DESCRIPTION =
  "AVORA Creative Digital Studio transforms ideas into impact with premium website development, promotional and AI videos, social media creatives, posters, banners, and YouTube thumbnails.";

const hasProductionDomain = isSiteUrlConfigured();

export const metadata: Metadata = {
  metadataBase: new URL(
    hasProductionDomain ? STUDIO_CONFIG.siteUrl : "http://localhost:3000"
  ),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  ...(hasProductionDomain
    ? {
        alternates: {
          canonical: "/",
        },
      }
    : {}),
  keywords: [
    "AVORA Creative Digital Studio",
    "AVORA Digital Studio",
    "Premium Website Development",
    "Business Website Development",
    "Promotional Video Creation",
    "AI Video Production",
    "Social Media Creative Design",
    "Poster and Banner Design",
    "YouTube Thumbnail Design",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [{ url: "/icon.png", type: "image/png", sizes: "192x192" }],
    apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "180x180" }],
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    type: "website",
    locale: "en_US",
    siteName: STUDIO_CONFIG.fullTitle,
    ...(hasProductionDomain ? { url: `${STUDIO_CONFIG.siteUrl}/` } : {}),
    images: [
      {
        url: "/frames/ezgif-frame-240.webp",
        width: 1280,
        height: 720,
        alt: "AVORA Creative Digital Studio — Ideas Into Impact",
      },
      {
        url: "/images/avora-logo.webp",
        width: 1254,
        height: 1254,
        alt: "AVORA Creative Digital Studio Brand Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/frames/ezgif-frame-240.webp"],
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
      className={`${cormorant.variable} ${manrope.variable} antialiased`}
    >
      <head>
        <link
          rel="preload"
          as="image"
          href="/frames/ezgif-frame-001.webp"
          media="(min-width: 769px), (min-width: 768px) and (orientation: landscape)"
        />
        <link
          rel="preload"
          as="image"
          href="/frames-mobile/ezgif-frame-001.webp"
          media="(max-width: 767px), (max-width: 768px) and (orientation: portrait)"
        />
      </head>
      <body className="bg-[#0B0B0D] text-[#F5F3EF] selection:bg-[#C8A96B]/30 selection:text-[#F5F3EF]">
        {children}
      </body>
    </html>
  );
}
