import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";

import Navbar from "@/app/components/layout/Navbar";
import { ThemeProvider } from "@/app/Provider/ThemeProvider";
import SmoothScroll from "@/app/Provider/scrollProvider/SmoothScroll";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://classfuse.dev"),

  title: {
    default: "ClassFuse — Tailwind CSS Class Formatter",
    template: "%s | ClassFuse",
  },

  description:
    "Convert multiline Tailwind CSS classes into a clean single line instantly. ClassFuse is a fast, free Tailwind CSS formatter built for developers.",

  keywords: [
    "Tailwind CSS formatter",
    "Tailwind CSS converter",
    "Tailwind class formatter",
    "Tailwind class converter",
    "Tailwind multiline to single line",
    "Tailwind one line converter",
    "Tailwind utility classes",
    "Tailwind CSS tools",
    "Tailwind developer tools",
    "CSS class formatter",
    "ClassFuse",
  ],

  authors: [
    {
      name: "ClassFuse",
    },
  ],

  creator: "ClassFuse",
  publisher: "ClassFuse",

  applicationName: "ClassFuse",

  category: "developer tools",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "ClassFuse — Tailwind CSS Class Formatter",

    description:
      "Turn multiline Tailwind CSS classes into one clean line instantly. Fast, simple, and built for developers.",

    url: "/",
    siteName: "ClassFuse",

    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "ClassFuse — Tailwind CSS Class Formatter",
      },
    ],

    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",

    title: "ClassFuse — Tailwind CSS Class Formatter",

    description:
      "Convert multiline Tailwind CSS classes into one clean line instantly.",

    images: ["/images/og-image.png"],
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
    icon: [
      {
        url: "/web-app-manifest-192x192.png",
        type: "image/png",
        sizes: "192x192",
      },
      {
        url: "/web-app-manifest-512x512.png",
        type: "image/png",
        sizes: "512x512",
      },
      {
        url: "/favicon.ico",
      },
      {
        url: "/images/classfuze.png",
        type: "image/png",
      },
    ],

    apple: "/web-app-manifest-512x512.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`  ${geistSans.variable} ${geistMono.variable} h-full antialiased  `}
    >
      <body
        className="min-h-full bg-background dark:bg-dark-background font-sans text-foreground dark:text-dark-foreground transition-colors duration-300 "
      >
        <ThemeProvider>
          <SmoothScroll>

            <div className="flex min-h-screen flex-col">
              <Navbar />

              <div className="flex-1">
                {children}
              </div>
            </div>
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}