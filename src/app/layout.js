import { Geist, Geist_Mono,Exo_2 } from "next/font/google";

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

const brandLogo=Exo_2({
  variable:"--font-brandLogo",
  subsets:["latin"]
})

export const metadata = {
  metadataBase: new URL("https://class-fuse.vercel.app"),

  /* ============================================================
     BASIC SEO
  ============================================================ */

  title: {
    default: "ClassFuse — Tailwind CSS Formatter & Class Sorter",
    template: "%s | ClassFuse",
  },

  description:
    "Format multiline Tailwind CSS classes into one clean line and optionally sort utilities into Tailwind's recommended order. Fast, free, and built for developers.",

  keywords: [
    /* Primary */
    "Tailwind CSS formatter",
    "Tailwind class formatter",
    "Tailwind CSS class sorter",
    "Tailwind class sorter",
    "Tailwind CSS sorter",
    "Tailwind class order",
    "Tailwind CSS class order",

    /* Formatting */
    "Tailwind multiline to single line",
    "Tailwind one line converter",
    "Tailwind class converter",
    "Tailwind CSS converter",
    "format Tailwind classes",

    /* Ordering */
    "sort Tailwind classes",
    "order Tailwind classes",
    "Tailwind recommended class order",
    "Tailwind utility class sorter",
    "Tailwind class organizer",

    /* Broader */
    "Tailwind utility classes",
    "Tailwind CSS tools",
    "Tailwind developer tools",
    "CSS class formatter",
    "developer tools",

    /* Brand */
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

  /* ============================================================
     CANONICAL
  ============================================================ */

  alternates: {
    canonical: "/",
  },

  /* ============================================================
     OPEN GRAPH
  ============================================================ */

  openGraph: {
    title: "ClassFuse — Tailwind CSS Formatter & Class Sorter",

    description:
      "Clean multiline Tailwind classes into one line. Keep your original order or sort utilities into Tailwind order when you want it.",

    url: "/",

    siteName: "ClassFuse",

    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "ClassFuse Tailwind CSS Formatter and Class Sorter",
      },
    ],

    locale: "en_US",

    type: "website",
  },

  /* ============================================================
     TWITTER / X
  ============================================================ */

  twitter: {
    card: "summary_large_image",

    title: "ClassFuse — Tailwind CSS Formatter & Class Sorter",

    description:
      "Turn multiline Tailwind classes into one clean line. Preserve your order or apply Tailwind ordering on demand.",

    images: ["/og-image.png"],
  },

  /* ============================================================
     SEARCH ENGINE CRAWLING
  ============================================================ */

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

  /* ============================================================
     ICONS
  ============================================================ */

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
        url: "/web-app-manifest-512x512.png",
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
      className={`${geistSans.variable} ${brandLogo.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body
        className="
           min-h-full
    bg-background
    font-sans
    text-foreground

    dark:bg-dark-background
    dark:text-dark-foreground
        "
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