// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/shared/SmoothScroll";
import { ThemeProvider } from "@/components/shared/ThemeProvider";
import { Toaster } from "react-hot-toast";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Umair Amir — Full-Stack Developer",
  description:
    "Full-stack developer specializing in MERN, Web3, and AI integrations. Building production-grade apps for clients worldwide. Based in Pakistan.",
  metadataBase: new URL("https://umairamir.com"),
  keywords: ["Full-Stack Developer", "MERN Stack", "Web3 Developer", "Next.js", "React", "Node.js", "Blockchain", "Pakistan"],
  openGraph: {
    title: "Umair Amir — Full-Stack Developer",
    description: "Full-stack developer specializing in MERN, Web3, and AI integrations.",
    url: "https://umairamir.com",
    siteName: "Umair Amir",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Umair Amir — Full-Stack Developer",
    description: "Full-stack developer specializing in MERN, Web3, and AI integrations.",
  },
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
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap"
        />
      </head>
      <body>
        <ThemeProvider>
          <SmoothScroll>
            <Navbar />
            <main>{children}</main>
            <Footer />
          </SmoothScroll>
          <Toaster position="top-center" toastOptions={{ duration: 5000 }} />
        </ThemeProvider>

        <Script
          src="https://ragbot-two.vercel.app/chatbot-embed.js"
          data-token="6eeb81b2a9943d1ce247e80489b7a528"
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}
