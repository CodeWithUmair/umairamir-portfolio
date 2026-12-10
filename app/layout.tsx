// app/layout.tsx
import type { Metadata } from "next";
import { Bricolage_Grotesque, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/shared/SmoothScroll";
import { Toaster } from "react-hot-toast";
import Script from "next/script";
import { WhatsAppBubble } from "@/components/shared/WhatsAppBubble";
import { PageTransition } from "@/components/shared/PageTransition";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

const heading = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});
const body = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});
const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Umair Amir: Full-Stack AI Developer",
    template: "%s — Umair Amir",
  },
  description:
    "Full-stack developer specializing in MERN, Web3, and AI integrations. Building production-grade apps for clients worldwide. Based in Pakistan.",
  metadataBase: new URL(SITE_URL),
  icons: { icon: "/favicon.svg" },
  // "./" resolves against each page's own path, so every route gets a self-referencing canonical.
  alternates: { canonical: "./" },
  keywords: ["Full-Stack Developer", "MERN Stack", "Web3 Developer", "Next.js", "React", "Node.js", "Blockchain", "Pakistan"],
  openGraph: {
    title: "Umair Amir: Full-Stack AI Developer",
    description: "Full-stack developer specializing in MERN, Web3, and AI integrations.",
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    creator: "@Umair__Amir",
    title: "Umair Amir: Full-Stack AI Developer",
    description: "Full-stack developer specializing in MERN, Web3, and AI integrations.",
  },
  // Set NEXT_PUBLIC_GSC_VERIFICATION to the token from Search Console's "HTML tag" method (optional).
  verification: process.env.NEXT_PUBLIC_GSC_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION }
    : undefined,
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
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable} ${mono.variable}`}>
      <body>
        <SmoothScroll>
          <Navbar />
          <main>
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
        </SmoothScroll>
        <WhatsAppBubble />
        <Toaster position="top-center" toastOptions={{ duration: 5000 }} />

        {/* <Script
          src="https://ragbot-two.vercel.app/chatbot-embed.js"
          data-token="6eeb81b2a9943d1ce247e80489b7a528"
          strategy="lazyOnload"
        /> */}
      </body>
    </html>
  );
}
